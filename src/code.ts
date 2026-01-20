/**
 * CX팀 UX Writer - Main Code
 * 사용자가 선택한 텍스트 레이어를 관리하고 UI와 통신합니다.
 */

// UI 표시
figma.showUI(__html__, { 
  width: 480, 
  height: 600,
  themeColors: true 
});

// 현재 선택된 텍스트 노드를 추적
let currentSelection: TextNode | null = null;

/**
 * 선택된 노드를 확인하고 텍스트 노드인 경우 UI에 정보 전송
 */
function handleSelectionChange() {
  const selection = figma.currentPage.selection;
  
  // 선택된 노드가 없거나 여러 개인 경우
  if (selection.length === 0) {
    currentSelection = null;
    figma.ui.postMessage({
      type: 'selection-changed',
      hasSelection: false,
      message: '텍스트 레이어를 선택해주세요'
    });
    return;
  }
  
  if (selection.length > 1) {
    currentSelection = null;
    figma.ui.postMessage({
      type: 'selection-changed',
      hasSelection: false,
      message: '하나의 텍스트 레이어만 선택해주세요'
    });
    return;
  }
  
  const node = selection[0];
  
  // 텍스트 노드가 아닌 경우
  if (node.type !== 'TEXT') {
    currentSelection = null;
    figma.ui.postMessage({
      type: 'selection-changed',
      hasSelection: false,
      message: '텍스트 레이어를 선택해주세요 (현재 선택: ' + node.type + ')'
    });
    return;
  }
  
  // 텍스트 노드인 경우
  currentSelection = node as TextNode;
  figma.ui.postMessage({
    type: 'selection-changed',
    hasSelection: true,
    text: currentSelection.characters,
    nodeName: currentSelection.name
  });
}

/**
 * 텍스트 노드의 내용을 업데이트
 */
async function updateTextNode(newText: string) {
  if (!currentSelection) {
    figma.ui.postMessage({
      type: 'update-error',
      message: '선택된 텍스트 레이어가 없습니다'
    });
    return;
  }
  
  try {
    // 현재 사용 중인 폰트 로드
    // 여러 폰트가 섞여있을 수 있으므로 모든 폰트 로드
    if (currentSelection.fontName === figma.mixed) {
      // 혼합된 폰트인 경우, 범위별로 폰트를 로드해야 하지만
      // 간단하게 처리하기 위해 전체를 단일 폰트로 설정
      await figma.loadFontAsync({ family: "Inter", style: "Regular" });
      currentSelection.fontName = { family: "Inter", style: "Regular" };
    } else {
      await figma.loadFontAsync(currentSelection.fontName as FontName);
    }
    
    // 텍스트 변경
    currentSelection.characters = newText;
    
    // 성공 메시지 전송
    figma.ui.postMessage({
      type: 'update-success',
      message: '텍스트가 성공적으로 업데이트되었습니다'
    });
    
    // 변경된 노드를 다시 선택하여 확인 가능하도록
    figma.currentPage.selection = [currentSelection];
    figma.viewport.scrollAndZoomIntoView([currentSelection]);
    
  } catch (error) {
    console.error('Error updating text:', error);
    figma.ui.postMessage({
      type: 'update-error',
      message: '텍스트 업데이트 중 오류가 발생했습니다: ' + (error as Error).message
    });
  }
}

/**
 * UI로부터 메시지 수신
 */
figma.ui.onmessage = async (msg: { type: string; text?: string }) => {
  switch (msg.type) {
    case 'update-text':
      if (msg.text !== undefined) {
        await updateTextNode(msg.text);
      }
      break;
      
    case 'close':
      figma.closePlugin();
      break;
      
    case 'notify':
      if (msg.text) {
        figma.notify(msg.text);
      }
      break;
      
    default:
      console.warn('Unknown message type:', msg.type);
  }
};

/**
 * 선택 변경 이벤트 리스너
 */
figma.on('selectionchange', () => {
  handleSelectionChange();
});

// 초기 선택 확인
handleSelectionChange();
