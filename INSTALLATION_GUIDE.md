# 🎨 UX Writing Tone Converter Plugin - Installation Guide

## 📌 About This Plugin
This Figma plugin automatically converts selected text to a friendly and approachable Korean UX Writing tone.

### Conversion Examples
- `확인해보세요` → `확인하기`
- `저장해주세요` → `저장하기`
- `완료되었습니다` → `완료됐어요`
- `시작하십시오` → `시작하기`

---

## 🚀 Installing the Plugin in Figma

### Step 1: Open Figma Desktop App
- Launch the Figma Desktop application
- **Note**: Development plugins can only be installed in the Desktop app, not in the web browser

### Step 2: Open Plugin Development Menu
1. In Figma menu, select **Plugins** → **Development** → **Import plugin from manifest...**
2. Or use keyboard shortcut:
   - Mac: `⌘ + Option + P` → Search for "Import plugin from manifest"
   - Windows: `Ctrl + Alt + P` → Search for "Import plugin from manifest"

### Step 3: Select manifest.json File
1. When the file picker opens, navigate to this project folder
2. Select the `manifest.json` file
3. Click the **"Open"** button

### Step 4: Installation Complete! 🎉
- The plugin is now installed in Figma
- You can find "UX writer" in the Plugins menu

---

## 💡 How to Use the Plugin

### Usage Steps:
1. **Select Text**: In Figma, select the text layer(s) you want to convert
   - You can select multiple text layers at once
   - Selecting a frame or group will convert all text inside

2. **Run Plugin**: 
   - Menu: **Plugins** → **Development** → **UX writer**
   - Or use keyboard shortcut to search for plugins

3. **Convert**: 
   - Click the **"✨ 톤 변환하기"** button in the plugin window
   - Text will be automatically converted to a friendly tone

4. **Review Results**:
   - Conversion results are displayed in the plugin window
   - You can see original → converted text

---

## 🔧 Updating After Code Changes

After modifying the code, follow these steps:

### 1. Build TypeScript
Navigate to the project folder in terminal and run:

```bash
npm run build
```

Or use watch mode for automatic building on file save:

```bash
npm run watch
```

### 2. Refresh Plugin in Figma
- Re-run the plugin in Figma Desktop app to load the latest code
- Or restart Figma

---

## 📋 Conversion Rules

Currently applied conversion rules:

| Original | Converted | Description |
|---------|-----------|-------------|
| ~해보세요 | ~하기 | Simplify call-to-action |
| ~해주세요 | ~하기 | Simplify call-to-action |
| ~하십시오 | ~하기 | Remove formal tone |
| ~하세요 | ~하기 | Simplify imperative |
| ~합니다 | ~해요 | Friendly tone |
| ~입니다 | ~이에요/예요 | Consider final consonant |
| ~됩니다 | ~돼요 | Friendly tone |
| ~되었습니다 | ~됐어요 | Friendly past tense |
| ~하였습니다 | ~했어요 | Friendly past tense |
| ~할 수 있습니다 | ~할 수 있어요 | Friendly possibility |

---

## 🎯 Customizing Conversion Rules

To add or modify conversion rules:

1. Open `code.ts` file
2. Modify the `rules` array in the `convertToFriendlyTone` function
3. Example of adding a new rule:

```typescript
{ pattern: /new_pattern/g, replacement: 'converted_result' }
```

4. Run `npm run build` after modifications

---

## 🔍 Troubleshooting

### Plugin doesn't appear in menu
- Make sure you're using Figma Desktop app
- Check **Plugins** → **Development** menu
- Restart Figma app

### Text is not converting
- Verify text layer is selected
- Check if text matches conversion patterns (see rules above)
- Check browser console (dev tools) for errors

### Code changes not reflecting
- Verify you ran `npm run build`
- Re-run the plugin in Figma
- Restart Figma app if needed

---

## 📚 References

- [Figma Plugin Official Documentation](https://www.figma.com/plugin-docs/)
- [Figma Plugin API Reference](https://www.figma.com/plugin-docs/api/api-reference/)
- [TypeScript Official Documentation](https://www.typescriptlang.org/)

---

## 📝 Project Structure

```
UX writer/
├── manifest.json      # Plugin configuration
├── code.ts           # TypeScript source code
├── code.js           # Compiled JavaScript (auto-generated)
├── ui.html           # Plugin UI
├── package.json      # Node.js package configuration
├── tsconfig.json     # TypeScript configuration
└── 설치_가이드.md    # Korean installation guide
└── INSTALLATION_GUIDE.md # This file (English)
```

---

## 🎉 Done!

You can now use the UX Writing Tone Converter plugin in Figma!

Feel free to reach out if you have any questions or issues.
