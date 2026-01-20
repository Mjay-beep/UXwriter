// #code.ts 전체 복사 붙여넣기

figma.showUI(__html__, { width: 400, height: 550 });

// 1. 사용자가 텍스트를 선택했을 때 UI로 정보를 보내는 기능
function sendSelectionToUI() {
  const selection = figma.currentPage.selection;
  
  if (selection.length === 1 && selection[0].type === "TEXT") {
    const textNode = selection[0] as TextNode;
    figma.ui.postMessage({
      type: 'selection-changed',
      hasSelection: true,
      text: textNode.characters,
      nodeName: textNode.name
    });
  } else {
    figma.ui.postMessage({
      type: 'selection-changed',
      hasSelection: false,
      message: '텍스트 레이어를 1개만 선택해주세요.'
    });
  }
}

// 초기 실행 시 현재 선택 상태 확인
sendSelectionToUI();

// 사용자가 마우스로 다른 걸 선택할 때마다 실행
figma.on("selectionchange", sendSelectionToUI);

// 2. UI(html)에서 보내온 요청 처리
figma.ui.onmessage = async (msg) => {
  
  if (msg.type === 'update-text') {
    const selection = figma.currentPage.selection;
    
    if (selection.length === 1 && selection[0].type === "TEXT") {
      const textNode = selection[0] as TextNode;
      
      // 폰트 로딩 (텍스트 변경 전 필수)
      await figma.loadFontAsync(textNode.fontName as FontName);
      
      // 텍스트 변경
      textNode.characters = msg.text;
      
      figma.ui.postMessage({ type: 'update-success' });
    } else {
      figma.ui.postMessage({ 
        type: 'update-error', 
        message: '선택된 텍스트가 없습니다.' 
      });
    }
  }
  
  if (msg.type === 'close') {
    figma.closePlugin();
  }
};