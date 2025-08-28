// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn open_window(url: &str) -> String {
    match tauri_plugin_opener::open_url(url, None::<&str>) {
        Ok(_) => {
            println!("Successfully opened URL: {}", url);
            "success".to_string()
        }
        Err(err) => {
            println!("Failed to open URL {}: {}", url, err);
            err.to_string()
        }
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![open_window])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
