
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
      
      let errorMsg = result.message || result.error || 'Unknown Error';
      
      // Enhance common error messages
      if (errorMsg.includes("API token is invalid")) {
        errorMsg += "\n(提示：API Key 應以 ntn_ 或 secret_ 開頭，請檢查設定)";
      } else if (errorMsg.includes("path")) {
        errorMsg += "\n(提示：可能是 Database ID 錯誤，或您忘記將 Integration 加入該頁面)";
      } else if (errorMsg.includes("Could not find database")) {
        errorMsg += "\n(提示：找不到資料庫。請確認 ID 正確，並已在 Notion 頁面右上角 'Connections' 加入您的整合)";
      }

      return { success: false, message: `上傳失敗: ${errorMsg}` };
    }
  } catch (error) {
    console.error("Submission failed", error);
    return { 
      success: false, 
      message: "連線錯誤，請檢查網路連線或確認 Vercel 部署狀態。" 
    };
  }
};
    