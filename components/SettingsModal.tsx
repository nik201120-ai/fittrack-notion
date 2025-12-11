import React, { useState, useEffect } from 'react';
import { X, Save, Key, Database, HelpCircle, Settings, Share, Download, Smartphone } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState('');
  const [dbId, setDbId] = useState('');

  useEffect(() => {
    if (isOpen) {
      const storedKey = localStorage.getItem('NOTION_API_KEY') || '';
      const storedDb = localStorage.getItem('NOTION_DATABASE_ID') || '';
      setApiKey(storedKey);
      setDbId(storedDb);
    }
  }, [isOpen]);

  const handleSave = () => {
    localStorage.setItem('NOTION_API_KEY', apiKey.trim());
    localStorage.setItem('NOTION_DATABASE_ID', dbId.trim());
    alert('設定已儲存！');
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
          
          {/* Section: How to Install (Make it an App) */}
          <div className="space-y-4">
             <h3 className="font-bold text-gray-800 flex items-center gap-2 text-lg border-b pb-2">
              <Smartphone size={20} className="text-blue-600" /> 如何變成 App？
            </h3>
            <div className="bg-blue-50 p-4 rounded-xl text-sm text-blue-900 space-y-3">
              <p className="font-bold">讓這個網頁變成全螢幕 App：</p>
              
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
                  點擊右上角「...」選單 → 選擇「安裝應用程式」或「加到主畫面」。
                </div>
              </div>
              
              <p className="text-xs opacity-75 mt-2 pt-2 border-t border-blue-200">
                安裝後請從桌面圖示開啟，就會是全螢幕模式囉！
              </p>
            </div>
          </div>

          {/* Section: Notion Settings */}
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 flex items-center gap-2 text-lg border-b pb-2">
              <Database size={20} className="text-gray-600" /> Notion 連動
            </h3>
            
            <div className="bg-orange-50 p-3 rounded-xl text-xs text-orange-800 space-y-1">
              <p className="font-bold flex items-center gap-1">
                <HelpCircle size={14} /> 如何取得密碼？
              </p>
              <p>1. 到 <a href="https://www.notion.so/my-integrations" target="_blank" rel="noreferrer" className="underline font-bold">Notion Integrations</a> 取得 Token。</p>
              <p>2. 在資料庫頁面右上角「...」→ Add connections 授權。</p>
              <p>3. 複製資料庫網址 ID。</p>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 flex items-center gap-1 ml-1">
                <Key size={12} /> Integration Token (Secret)
              </label>
              <input 
                type="password" 
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="secret_..."
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-mono text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 flex items-center gap-1 ml-1">
                <Database size={12} /> Database ID
              </label>
              <input 
                type="text" 
                value={dbId}
                onChange={(e) => setDbId(e.target.value)}
                placeholder="位於網址列的 ID"
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-mono text-sm"
              />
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