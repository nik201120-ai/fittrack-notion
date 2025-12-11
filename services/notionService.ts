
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

  console.log("Preparing to submit to Notion...", session);

  if (!apiKey || !dbId) {
    console.log("No API keys found.");
    return { success: false, message: "請先至設定頁面輸入 Notion API Key 與 Database ID" };
  }

  try {
    // 改為呼叫我們自己的後端 API (位於 api/notion.js)
    // 這樣可以解決瀏覽器的 CORS 跨域問題
    const response = await fetch('/api/notion', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        apiKey,
        dbId,
        data: {
          properties: {
            'Name': { 
              title: [
                { text: { content: `${session.bodyPart} Workout - ${new Date(session.date).toLocaleDateString()}` } }
              ] 
            },
            'Date': { 
              date: { start: session.date } 
            },
            'Summary': { 
              rich_text: [
                { text: { content: JSON.stringify(session.logs, null, 2).substring(0, 2000) } }
              ] 
            }
          }
        }
      })
    });

    const result = await response.json();

    if (response.ok) {
      return { success: true };
    } else {
      console.error("API Error:", result);
      return { success: false, message: `上傳失敗: ${result.message || result.error || 'Unknown Error'}` };
    }
  } catch (error) {
    console.error("Submission failed", error);
    return { 
      success: false, 
      message: "連線錯誤，請檢查網路連線。" 
    };
  }
};
