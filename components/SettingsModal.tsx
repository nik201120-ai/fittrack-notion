
import React, { useState, useEffect } from 'react';
import { X, Save, Key, Database, HelpCircle, Settings, Share, Smartphone, AlertTriangle, Link as LinkIcon, Check } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState('');
  const [dbId, setDbId] = useState('');
  const [extractedMsg, setExtractedMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      const storedKey = localStorage.getItem('NOTION_API_KEY');
      const storedDb = localStorage.getItem('NOTION_DATABASE_ID');
      setApiKey(storedKey || '');
      setDbId(storedDb || '');
      setExtractedMsg('');
    }
  }, [isOpen]);

  // 自動從網址提取 ID
  const handleDbIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    
    // 嘗試偵測是否為網址，並提取 32 位 ID
    // Notion ID 通常是 32 個 hex 字元
    const match = val.match(/([a-f0-9]{32})/);
    
    if (match && (val.includes('notion.so') || val.length > 32)) {
      setDbId(match[1]);
      setExtractedMsg('✨ 已自動從網址提取 Database ID');
      // 3秒後清除提示
      setTimeout(() => setExtractedMsg(''), 3000);
    } else {
      setDbId(val);
      setExtractedMsg('');
    }
  };

  const handleSave = () => {
    let cleanKey = apiKey.trim();
    if (cleanKey.startsWith('Bearer ')) {
      cleanKey = cleanKey.substring(7).trim();
    }

    const cleanDbId = dbId.trim();

    if (!cleanKey || !cleanDbId) {
      alert('請輸入完整的 API Key 和 Database ID');
      return;
    }

    const isValidPrefix = cleanKey.startsWith('secret_') || cleanKey.startsWith('ntn_');
    
    if (!isValidPrefix) {
      const confirm = window.confirm('警告：Notion API Key 通常以 "secret_" 或 "ntn_" 開頭。\n您輸入的格式看起來不太正確，確定要儲存嗎？');
      if (!confirm) return;
    }

    localStorage.setItem('NOTION_API_KEY', cleanKey);
    localStorage.setItem('NOTION_DATABASE_ID', cleanDbId);
    alert('設定已儲存！請嘗試重新同步。');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto no-scrollbar flex flex-col animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="bg-gray-900 text-white p-4 flex justify-between items-center sticky top-0 z-10">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Settings size={20} /> 設定與安裝
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-8">
          
          {/* Section: Notion Settings */}
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 flex items-center gap-2 text-lg border-b pb-2">
              <Database size={20} className="text-gray-600" /> Notion 連動設定
            </h3>

            <div className="bg-blue-50 p-4 rounded-xl text-sm text-blue-900 space-y-2">
              <p className="font-bold flex items-center gap-1">
                <HelpCircle size={14} /> 如何取得金鑰？
              </p>
              <ol className="list-decimal pl-4 space-y-1 text-xs">
                <li>
                  前往 <a href="https://www.notion.so/my-integrations" target="_blank" rel="noreferrer" className="underline font-bold">Notion Integrations</a> 建立新整合。
                </li>
                <li>複製 <strong>Internal Integration Secret</strong> (ntn_ 或 secret_ 開頭)。</li>
                <li>到您的 Notion 資料庫頁面，點擊右上角 <strong>...</strong> &gt; <strong>Connections</strong> &gt; <strong>Connect to</strong>。</li>
                <li>搜尋並選擇您剛建立的整合 (最常忘記這步！)。</li>
              </ol>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 flex items-center gap-1 ml-1">
                <Key size={12} /> API Key (Secret)
              </label>
              <input 
                type="password" 
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="ntn_... 或 secret_..."
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-mono text-sm"
              />
              {apiKey.length > 5 && !apiKey.startsWith('secret_') && !apiKey.startsWith('ntn_') && (
                 <p className="text-[10px] text-red-500 flex items-center gap-1 ml-1">
                   <AlertTriangle size={10} /> 格式警告：Key 通常以 ntn_ 或 secret_ 開頭
                 </p>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 flex items-center justify-between ml-1">
                <span className="flex items-center gap-1"><Database size={12} /> Database ID</span>
                {extractedMsg && (
                  <span className="text-green-600 flex items-center gap-1 animate-pulse">
                    <Check size={10} /> {extractedMsg}
                  </span>
                )}
              </label>
              <div className="relative">
                <input 
                  type="text" 
                  value={dbId}
                  onChange={handleDbIdChange}
                  placeholder="貼上資料庫網址 (如 https://notion.so/...)"
                  className="w-full p-3 pl-10 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-mono text-sm text-ellipsis"
                />
                <LinkIcon size={16} className="absolute left-3 top-3.5 text-gray-400" />
              </div>
              <p className="text-[10px] text-gray-400 ml-1">
                提示：直接貼上 Notion 頁面的網址，我會自動幫您擷取 ID
              </p>
            </div>
          </div>

          {/* Section: How to Install */}
          <div className="space-y-4">
             <h3 className="font-bold text-gray-800 flex items-center gap-2 text-lg border-b pb-2">
              <Smartphone size={20} className="text-blue-600" /> 如何變成 App？
            </h3>
            <div className="bg-gray-50 p-4 rounded-xl text-sm text-gray-700 space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-white p-2 rounded-lg shadow-sm shrink-0">
                  <Share size={20} className="text-blue-500" />
                </div>
                <div>
                  <span className="font-bold block">iOS (Safari)</span>
                  點擊下方「分享」按鈕 → 往下滑找到「加入主畫面」。
                </div>
              </div>
              <div className="flex items-start gap-3">
                 <div className="bg-white p-2 rounded-lg shadow-sm shrink-0">
                  <Settings size={20} className="text-gray-500" />
                </div>
                <div>
                  <span className="font-bold block">Android (Chrome)</span>
                  點擊右上角「...」選單 → 選擇「安裝應用程式」。
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end sticky bottom-0 z-10">
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-800 active:transform active:scale-95 transition-all shadow-lg w-full justify-center"
          >
            <Save size={18} />
            儲存設定
          </button>
        </div>

      </div>
    </div>
  );
};

export default SettingsModal;
