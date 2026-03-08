import { CPP_MANAGERS, DOTNET_MANAGERS, GO_MANAGERS, JS_MANAGERS, RUST_MANAGERS } from '@/enums/managers';
import type { TechCategory } from '@/types';

export const gui: TechCategory = {
  id: 'gui',
  label: { zh: 'GUI 桌面', en: 'GUI' },
  groups: [
    {
      managers: JS_MANAGERS,
      items: [
        { key: 'electron', name: 'Electron' },
        { key: '@tauri-apps/api', name: 'Tauri' },
        { key: '@tauri-apps/cli', name: 'Tauri CLI' },
        { key: 'nwjs', name: 'NW.js' },
        { key: 'neutralinojs', name: 'Neutralinojs' },
      ],
    },
    {
      managers: RUST_MANAGERS,
      items: [
        { key: 'tauri', name: 'Tauri' },
        { key: 'iced', name: 'Iced' },
        { key: 'freya', name: 'Freya' },
        { key: 'egui', name: 'egui' },
        { key: 'slint', name: 'Slint' },
      ],
    },
    {
      managers: DOTNET_MANAGERS,
      items: [
        { key: 'Avalonia', name: 'Avalonia' },
        { key: 'Avalonia.Desktop', name: 'Avalonia Desktop' },
      ],
    },
    {
      managers: GO_MANAGERS,
      items: [
        { key: 'fyne.io/fyne/v2', name: 'Fyne' },
        { key: 'gioui.org', name: 'Gio' },
        { key: 'github.com/wailsapp/wails/v2', name: 'Wails' },
      ],
    },
    {
      managers: CPP_MANAGERS,
      items: [
        { key: 'qt', name: 'Qt' },
        { key: 'qtbase', name: 'Qt Base' },
        { key: 'qt6', name: 'Qt 6' },
      ],
    },
  ],
};
