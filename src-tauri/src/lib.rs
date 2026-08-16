use windows::Win32::Storage::FileSystem::GetLogicalDrives;
use winreg::enums::*;
use winreg::RegKey;
use std::path::Path;
use serde_repr::{Serialize_repr, Deserialize_repr};
#[derive(Serialize_repr, Deserialize_repr, Clone)]
#[repr(u8)]
enum GamePathState {
    Finding = 0, Found = 1, NotFound = 2
}
#[derive(serde::Serialize, serde::Deserialize, Clone)]
struct GamePath {
    path: String,
    state: GamePathState
}
fn get_steam_path() -> Result<String, std::io::Error> {
    let root_key = RegKey::predef(HKEY_LOCAL_MACHINE);
    let sub_key = root_key.open_subkey(r"SOFTWARE\Valve\Steam")?;
    sub_key.get_value("InstallPath")
}
#[tauri::command]
fn get_cs2_path() -> GamePath {
    let steam_path:String;
    let not_found_path = String::from("未找到CS2安装位置");
    match get_steam_path() {
        Ok(path) => {
            steam_path = path;
        }
        Err(e) => {
            return GamePath {path: not_found_path, state: GamePathState::NotFound}
        }
    }
    let path_str = format!("{}\\steamapps\\common\\Counter-Strike Global Offensive",steam_path);
    let path = Path::new(&path_str);
    if path.exists(){
        return GamePath {path: path_str, state: GamePathState::Found}
    }
    unsafe {
        let bitmask = GetLogicalDrives();
        for i in 0..26 {
            if(bitmask >> i & 1) == 1 {
                let drive_letter = char::from_u32(65+i).unwrap();
                let path_str = format!("{}:\\SteamLibrary\\steamapps\\common\\Counter-Strike Global Offensive",drive_letter);
                let path = Path::new(&path_str);
                return if path.exists() {
                    GamePath { path: path_str, state: GamePathState::Found }
                } else {
                    continue;
                }
            }
        }
        GamePath {path: not_found_path, state: GamePathState::NotFound}
    }
}

const START: &str = "// cs2-crosshair-manager start";
const END: &str = "// cs2-crosshair-manager end";
fn _install(game_path:&str, cfg_script:&str) -> std::io::Result<()> {
    let autoexec_path = format!("{}\\game\\csgo\\cfg\\autoexec.cfg", game_path);
    if !Path::new(&autoexec_path).exists() {
        std::fs::File::create(&autoexec_path)?;
    }
    let origin = std::fs::read_to_string(&autoexec_path)?;

    let mut block = false;
    let filtered_lines: Vec<&str> = origin
        .lines()
        .filter(|line| {
            let trimmed = line.trim();
            if trimmed == START {
                block = true;
                return false;
            }
            if trimmed == END {
                block = false;
                return false;
            }
            !block
        })
        .collect();

    let mut new_content = filtered_lines.join("\n");
    new_content.push_str("\n");
    new_content.push_str(START);
    new_content.push_str("\n");
    new_content.push_str(cfg_script);
    new_content.push_str("\n");
    new_content.push_str(END);

    std::fs::write(&autoexec_path, new_content)?;
    Ok(())
}
#[tauri::command]
fn install_to_game(game_path:&str, cfg_script:&str) -> String {
    match _install(game_path, cfg_script) {
        Ok(()) => {
            String::from("安装成功")
        }
        Err(e) => {
            format!("安装失败: {}", e)
        }
    }
}
fn _uninstall(game_path:&str) -> std::io::Result<()> {
    let autoexec_path = format!("{}\\game\\csgo\\cfg\\autoexec.cfg", game_path);
    let origin = std::fs::read_to_string(&autoexec_path)?;

    let mut block = false;
    let filtered_lines: Vec<&str> = origin
        .lines()
        .filter(|line| {
            let trimmed = line.trim();
            if trimmed == START {
                block = true;
                return false;
            }
            if trimmed == END {
                block = false;
                return false;
            }
            !block
        })
        .collect();

    let new_content = filtered_lines.join("\n");

    std::fs::write(&autoexec_path, new_content)?;
    Ok(())
}
#[tauri::command]
fn uninstall(game_path:&str) -> String {
    match _uninstall(game_path) {
        Ok(()) => {
            String::from("卸载成功")
        }
        Err(e) => {
            format!("卸载失败: {}", e)
        }
    }
}
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![get_cs2_path, install_to_game, uninstall])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}