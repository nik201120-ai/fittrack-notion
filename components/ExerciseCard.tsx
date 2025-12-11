
import React, { useRef, useState } from 'react';
import { Camera, Settings, Dumbbell, Repeat, PlayCircle, X } from 'lucide-react';
import { Exercise, ExerciseLog } from '../types';

interface ExerciseCardProps {
  exercise: Exercise;
  log: ExerciseLog;
  onChange: (field: keyof ExerciseLog, value: any) => void;
  colorClass: string;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, log, onChange, colorClass }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showDemo, setShowDemo] = useState(false);

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onChange('photo', e.target.files[0]);
    }
  };

  const isYouTube = (url: string) => url.includes('youtube') || url.includes('youtu.be');

  const getEmbedUrl = (url: string) => {
    if (!isYouTube(url)) return url;
    
    let videoId = '';
    let startTime = 0;

    // Extract Video ID
    if (url.includes('youtu.be')) {
      videoId = url.split('youtu.be/')[1]?.split('?')[0];
    } else if (url.includes('v=')) {
      videoId = url.split('v=')[1]?.split('&')[0];
    } else if (url.includes('/embed/')) {
      videoId = url.split('/embed/')[1]?.split('?')[0];
    }

    // Extract Time (t=1m30s or t=90)
    if (url.includes('t=') || url.includes('start=')) {
      const timeParam = url.match(/[?&](t|start)=([^&]+)/)?.[2];
      if (timeParam) {
        if (timeParam.match(/\d+m\d+s/)) {
          // Format: 1m30s
          const minutes = parseInt(timeParam.split('m')[0]) || 0;
          const seconds = parseInt(timeParam.split('m')[1].replace('s','')) || 0;
          startTime = minutes * 60 + seconds;
        } else {
          // Format: 90 (seconds)
          startTime = parseInt(timeParam.replace('s', '')) || 0;
        }
      }
    }

    return `https://www.youtube.com/embed/${videoId}?start=${startTime}&autoplay=1`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-3">
      <div className="flex justify-between items-start mb-3">
        <h3 className={`text-lg font-bold ${colorClass}`}>{exercise.name}</h3>
        {exercise.demoUrl && (
          <button 
            onClick={() => setShowDemo(!showDemo)}
            className="text-xs flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-full transition-colors font-medium"
          >
            {showDemo ? <X size={14} /> : <PlayCircle size={14} />}
            {showDemo ? '關閉示範' : '動作示範'}
          </button>
        )}
      </div>

      {/* Demo Section */}
      {showDemo && exercise.demoUrl && (
        <div className="mb-4 rounded-xl overflow-hidden bg-black aspect-video relative shadow-inner">
          {isYouTube(exercise.demoUrl) ? (
            <iframe 
              width="100%" 
              height="100%" 
              src={getEmbedUrl(exercise.demoUrl)} 
              title="Exercise Demo" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          ) : (
            <img 
              src={exercise.demoUrl} 
              alt="Demo" 
              className="w-full h-full object-contain"
            />
          )}
        </div>
      )}
      
      <div className="grid grid-cols-2 gap-3 mb-3">
        {/* Weight Input */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 flex items-center gap-1">
            <Dumbbell size={12} /> 重量 (kg)
          </label>
          <input
            type="number"
            inputMode="decimal"
            value={log.weight}
            onChange={(e) => onChange('weight', e.target.value)}
            placeholder="0"
            className="w-full p-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500 text-lg font-semibold text-center"
          />
        </div>

        {/* Sets Input */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 flex items-center gap-1">
            <Repeat size={12} /> 組數
          </label>
          <input
            type="number"
            inputMode="numeric"
            value={log.sets}
            onChange={(e) => onChange('sets', e.target.value)}
            placeholder="3"
            className="w-full p-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500 text-lg font-semibold text-center"
          />
        </div>
      </div>

      {/* Equipment Settings */}
      <div className="mb-3 space-y-1">
         <label className="text-xs font-semibold text-gray-500 flex items-center gap-1">
            <Settings size={12} /> 器材設置 / 筆記
          </label>
        <input
          type="text"
          value={log.settings}
          onChange={(e) => onChange('settings', e.target.value)}
          placeholder="例如: 座椅高度 4, 插銷位置 2"
          className="w-full p-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500 text-sm"
        />
      </div>

      {/* Photo Upload */}
      <div className="flex items-center gap-3 mt-2">
        <input 
          type="file" 
          accept="image/*" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
        />
        <button 
          onClick={handlePhotoClick}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg border border-dashed border-gray-300 text-gray-500 text-sm font-medium hover:bg-gray-50 active:bg-gray-100 transition-colors ${log.photo ? 'bg-green-50 border-green-300 text-green-700' : ''}`}
        >
          <Camera size={16} />
          {log.photo ? '已紀錄照片 (點擊更換)' : '拍攝器材設置'}
        </button>
      </div>
    </div>
  );
};

export default ExerciseCard;
