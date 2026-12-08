//! Gibt der Kopie von bl0kz.exe für einen Block eine eigene Programm-Identität (Versionsangaben),
//! damit Wave Link und der Windows-Mixer jeden Block als eigene App unter seinem Namen zeigen.

#[cfg(windows)]
pub fn brand_exe(path: &std::path::Path, name: &str) -> Result<(), String> {
    use windows::core::PCWSTR;
    use windows::Win32::System::LibraryLoader::{BeginUpdateResourceW, EndUpdateResourceW, UpdateResourceW};

    fn u16s(s: &str) -> Vec<u8> {
        s.encode_utf16().chain(Some(0)).flat_map(|c| c.to_le_bytes()).collect()
    }
    fn pad4(v: &mut Vec<u8>) {
        while v.len() % 4 != 0 {
            v.push(0);
        }
    }
    // Ein Knoten der Versionsangabe: Länge, Wert-Länge, Typ, Schlüssel, Wert, Kinder
    fn node(key: &str, wtype: u16, vlen: u16, value: &[u8], kids: &[Vec<u8>]) -> Vec<u8> {
        let mut b = vec![0u8; 6];
        b.extend(u16s(key));
        pad4(&mut b);
        b.extend_from_slice(value);
        pad4(&mut b);
        for k in kids {
            b.extend_from_slice(k);
            pad4(&mut b);
        }
        let len = b.len() as u16;
        b[0..2].copy_from_slice(&len.to_le_bytes());
        b[2..4].copy_from_slice(&vlen.to_le_bytes());
        b[4..6].copy_from_slice(&wtype.to_le_bytes());
        b
    }
    let title = format!("bl0kz - {}", name);
    let orig = format!("{}.exe", title);
    let strs: Vec<(&str, String)> = vec![
        ("CompanyName", "bl0kz".into()),
        ("FileDescription", title.clone()),
        ("FileVersion", "0.1.0.0".into()),
        ("InternalName", title.clone()),
        ("OriginalFilename", orig),
        ("ProductName", title.clone()),
        ("ProductVersion", "0.1.0.0".into()),
    ];
    let kids: Vec<Vec<u8>> = strs
        .iter()
        .map(|(k, v)| {
            let val = u16s(v);
            node(k, 1, (val.len() / 2) as u16, &val, &[])
        })
        .collect();
    let table = node("040904B0", 1, 0, &[], &kids);
    let sfi = node("StringFileInfo", 1, 0, &[], &[table]);
    let var = node("Translation", 0, 4, &[0x09, 0x04, 0xB0, 0x04], &[]);
    let vfi = node("VarFileInfo", 1, 0, &[], &[var]);
    let mut fixed: Vec<u8> = Vec::new();
    for d in [0xFEEF04BDu32, 0x00010000, 0x00010000, 0, 0x00010000, 0, 0x3F, 0, 0x00040004, 1, 0, 0, 0] {
        fixed.extend_from_slice(&d.to_le_bytes());
    }
    let root = node("VS_VERSION_INFO", 0, 52, &fixed, &[sfi, vfi]);
    unsafe {
        let wide: Vec<u16> = path.to_string_lossy().encode_utf16().chain(Some(0)).collect();
        let h = BeginUpdateResourceW(PCWSTR(wide.as_ptr()), false).map_err(|e| e.to_string())?;
        let r = UpdateResourceW(h, PCWSTR(16 as *const u16), PCWSTR(1 as *const u16), 0x0409, Some(root.as_ptr() as *const _), root.len() as u32);
        let _ = EndUpdateResourceW(h, r.is_err());
        r.map_err(|e| e.to_string())
    }
}

#[cfg(not(windows))]
pub fn brand_exe(_path: &std::path::Path, _name: &str) -> Result<(), String> {
    Ok(())
}
