
import React, { useState, useEffect } from 'react';
import { Send, CheckCircle, AlertCircle, Edit3, Settings, Dumbbell, Activity, Copy, Check } from 'lucide-react';
import { WORKOUT_PLANS, WORKOUT_REMINDER } from './constants';
import { BodyPart, ExerciseLog, DayPlan } from './types';
import WarmupSection from './components/WarmupSection';
import ExerciseCard from './components/ExerciseCard';
import SettingsModal from './components/SettingsModal';
import { submitToNotion } from './services/notionService';

const App: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<BodyPart>('CHEST');
  const [reminderText, setReminderText] = useState(WORKOUT_REMINDER);
  const [isEditingReminder, setIsEditingReminder] = useState(false);
  const [logs, setLogs] = useState<Record<string, ExerciseLog>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{success: boolean; message?: string} | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const currentPlan = WORKOUT_PLANS[selectedDay];

  // Initialize logs when day changes
  useEffect(() => {
    const initialLogs: Record<string, ExerciseLog> = {};
    currentPlan.exercises.forEach(ex => {
      if (!logs[ex.id]) {
        initialLogs[ex.id] = { weight: '', sets: '3', settings: '' };
      }
    });
    setLogs(prev => ({ ...prev, ...initialLogs }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDay]);

  const handleLogChange = (exerciseId: string, field: keyof ExerciseLog, value: any) => {
    setLogs(prev => ({
      ...prev,
      [exerciseId]: {
        ...prev[exerciseId],
        [field]: value
      }
    }));
  };

  // 產生格式化文字： "1.胸推 20kg (座椅4) 2.夾胸..."
  const generateLogText = () => {
    let text = "";
    let index = 1;
    currentPlan.exercises.forEach(ex => {
      const log = logs[ex.id];
      if (log && (log.weight || log.settings)) {
        text += `${index}.${ex.name} `;
        if (log.weight) text += `${log.weight}kg `;
        if (log.sets && log.sets !== '3') text += `${log.sets}組 `;
        if (log.settings) text += `(${log.settings}) `;
        text += "  ";
        index++;
      }
    });
    return text;
  };

  const handleCopy = () => {
    const text = generateLogText();
    if (!text) {
      alert("目前沒有輸入任何紀錄喔！");
      return;
    }
    navigator.clipboard.writeText(text).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitResult(null);
    try {
      const logText = generateLogText();
      
      if (!logText) {
        alert("請先輸入一些數據再上傳");
        setIsSubmitting(false);
        return;
      }

      // 中文部位名稱
      const bodyPartLabel = selectedDay === 'CHEST' ? '胸' : 
                            selectedDay === 'LEGS' ? '腿' : 
                            selectedDay === 'SHOULDER' ? '肩' : '背';

      const result = await submitToNotion({
        date: new Date().toISOString(),
        bodyPart: selectedDay,
        bodyPartLabel: bodyPartLabel,
        logs: logs,
        logText: logText
      });

      setSubmitResult(result);
      
      if (result.success) {
        setTimeout(() => setSubmitResult(null), 3000);
      } else {
        alert(result.message);
      }

    } catch (error) {
      console.error("Submission failed", error);
      alert("上傳失敗");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 text-gray-900 font-sans overflow-hidden">
      
      {/* Top Bar */}
      <div className="bg-white px-4 py-3 flex justify-between items-center shadow-sm z-20 shrink-0">
        <h1 className="text-xl font-black tracking-tighter flex items-center gap-2">
          <Activity className="text-blue-600" /> FitTrack
        </h1>
        <button 
          onClick={() => setIsSettingsOpen(true)}
          className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
        >
          <Settings size={20} className="text-gray-600" />
        </button>
      </div>

      {/* Main Content Area (Scrollable) */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
        
        {/* Day Header */}
        <div className={`${currentPlan.bgLight} px-4 py-6 mb-4 transition-colors duration-300`}>
           <h2 className={`text-3xl font-bold ${currentPlan.color} mb-1`}>{currentPlan.label}</h2>
           <p className="text-gray-600 font-medium opacity-80">{currentPlan.subLabel}</p>
        </div>

        <div className="px-4 max-w-md mx-auto">
          <WarmupSection />

          {/* Reminder */}
          <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-3 mb-6 relative group">
             <div className="flex items-start gap-2">
               <AlertCircle className="text-yellow-600 flex-shrink-0 mt-0.5" size={16} />
               <div className="flex-1">
                 {isEditingReminder ? (
                   <textarea 
                    className="w-full bg-white border border-yellow-300 rounded p-2 text-sm text-gray-700 focus:outline-none"
                    rows={2}
                    value={reminderText}
                    onChange={(e) => setReminderText(e.target.value)}
                    onBlur={() => setIsEditingReminder(false)}
                    autoFocus
                   />
                 ) : (
                   <p className="text-sm text-yellow-800 leading-relaxed" onClick={() => setIsEditingReminder(true)}>
                     {reminderText}
                   </p>
                 )}
               </div>
               <button onClick={() => setIsEditingReminder(!isEditingReminder)} className="text-yellow-400">
                  <Edit3 size={14} />
               </button>
             </div>
          </div>

          {/* Exercises */}
          <div className="space-y-4">
            {currentPlan.exercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                log={logs[exercise.id] || { weight: '', sets: '', settings: '' }}
                onChange={(field, value) => handleLogChange(exercise.id, field, value)}
                colorClass={currentPlan.color}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating Buttons (Above Tab Bar) */}
      <div className="absolute bottom-20 left-0 right-0 px-6 flex gap-2 justify-center z-20 pointer-events-none">
        
        {/* Upload Button */}
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={`pointer-events-auto flex-1 max-w-[200px] py-3.5 rounded-2xl shadow-xl flex items-center justify-center gap-2 text-white font-bold text-lg transition-all transform active:scale-95 ${
            submitResult?.success 
              ? 'bg-green-500' 
              : isSubmitting 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-gray-900 hover:bg-gray-800'
          }`}
        >
          {submitResult?.success ? (
            <>
              <CheckCircle size={20} />
              完成
            </>
          ) : isSubmitting ? (
            '...'
          ) : (
            <>
              <Send size={18} />
              同步
            </>
          )}
        </button>

        {/* Copy Button */}
        <button 
          onClick={handleCopy} 
          className="pointer-events-auto w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center bg-white text-gray-700 border border-gray-200 active:scale-95 transition-all"
        >
           {isCopied ? <Check size={24} className="text-green-600"/> : <Copy size={24}/>}
        </button>
      </div>

      {/* Bottom Navigation Tab Bar */}
      <div className="bg-white border-t border-gray-100 flex justify-around items-center h-16 shrink-0 z-30 pb-safe">
        {(Object.values(WORKOUT_PLANS) as DayPlan[]).map((plan) => {
          const isActive = selectedDay === plan.id;
          return (
            <button
              key={plan.id}
              onClick={() => setSelectedDay(plan.id)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all ${
                isActive ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <div className={`p-1 rounded-full ${isActive ? plan.bgLight : ''}`}>
                 <Dumbbell size={isActive ? 24 : 20} className={isActive ? plan.color : ''} />
              </div>
              <span className={`text-[10px] font-bold ${isActive ? plan.color : ''}`}>
                {plan.label.replace('訓練日', '')}
              </span>
            </button>
          );
        })}
      </div>

      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
};

export default App;