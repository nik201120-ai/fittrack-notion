import { WorkoutSession } from '../types';

// Helper to get keys from storage
const getNotionCreds = () => {
  return {
    apiKey: localStorage.getItem('NOTION_API_KEY'),
    dbId: localStorage.getItem('NOTION_DATABASE_ID')
  };
};

export const submitToNotion = async (session: WorkoutSession): Promise<{success: boolean; message?: string}> => {
  const { apiKey, dbId } = getNotionCreds();

  if (!apiKey || !dbId) {
    return { success: false, message: "請先至設定頁面輸入 Notion API Key 與 Database ID" };
  }

  // Notion Properties 結構
  const properties: any = {
    '日期': { 
      date: { start: session.date } 
    },
    '部位': { 
      select: { name: session.bodyPartLabel || session.bodyPart } 
    },
    '訓練': { 
      title: [
        { text: { content: session.logText || '無紀錄' } }
      ] 
    }
  };

  try {
    const response = await fetch('/api/notion', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        apiKey,
        dbId,
        data: { properties }
      })
    });

    const result = await response.json();

    if (response.ok) {
      return { success: true };
    } else {
      console.error("API Error:", result);
      // 如果是 500 或 400 錯誤，通常回傳後端的錯誤訊息
      return { success: false, message: `上傳失敗: ${result.message || result.error || 'Unknown Error'}` };
    }
  } catch (error) {
    console.error("Submission failed", error);
    return { 
      success: false, 
      message: "連線錯誤，請檢查網路連線或確認 Vercel 部署狀態。" 
    };
  }
};