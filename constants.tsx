
import { DayPlan } from './types';

export const WARMUP_LINKS = [
  { name: 'Full Body Dynamic Warmup', url: 'https://www.youtube.com/results?search_query=dynamic+warmup' },
  { name: 'Shoulder Mobility', url: 'https://www.youtube.com/results?search_query=shoulder+mobility' },
  { name: 'Leg Activation', url: 'https://www.youtube.com/results?search_query=leg+activation' },
];

export const WORKOUT_REMINDER = `暖身 1 組後，正式組 12 下 * 3 組。組間休息 90 秒。`;

export const WORKOUT_PLANS: Record<string, DayPlan> = {
  CHEST: {
    id: 'CHEST',
    label: '胸訓練日',
    subLabel: '胸肌 / 肱二頭肌 / 三角肌後束',
    color: 'text-blue-600',
    bgLight: 'bg-blue-50',
    bgDark: 'bg-blue-600',
    exercises: [
      { 
        id: 'chest_press', 
        name: '胸推 (Chest Press)',
        demoUrl: 'https://youtu.be/EsE655BCW84?t=1m5s' // 範例：從 1分05秒 開始
      },
      { 
        id: 'chest_fly', 
        name: '胸飛鳥 (Chest Fly)',
        demoUrl: 'https://www.youtube.com/watch?v=Z57CtFmRMxA&t=30' // 範例：從 30秒 開始
      },
      { id: 'reverse_fly', name: '反向飛鳥 (Reverse Fly)' },
      { id: 'bicep_curl', name: '二頭彎舉 (Bicep Curl)' },
    ]
  },
  LEGS: {
    id: 'LEGS',
    label: '腿訓練日',
    subLabel: '臀大肌 / 股二頭肌 / 股四頭肌 / 小腿',
    color: 'text-green-600',
    bgLight: 'bg-green-50',
    bgDark: 'bg-green-600',
    exercises: [
      { 
        id: 'leg_press', 
        name: '腿推 (Leg Press)',
        demoUrl: 'https://youtu.be/IZxyjW7MPJQ'
      },
      { id: 'leg_curl', name: '腿後勾 (Leg Curl)' },
      { id: 'leg_extension', name: '膝屈伸 (Leg Extension)' },
    ]
  },
  SHOULDER: {
    id: 'SHOULDER',
    label: '肩訓練日',
    subLabel: '三角肌前束 中束 / 肱三頭肌',
    color: 'text-orange-500',
    bgLight: 'bg-orange-50',
    bgDark: 'bg-orange-500',
    exercises: [
      { 
        id: 'shoulder_press', 
        name: '肩推 (Shoulder Press)',
        demoUrl: 'https://youtu.be/W1SD96lrudY'
      },
      { id: 'lateral_raise', name: '側平舉 (Lateral Raise)' },
      { id: 'tricep_pushdown', name: '三頭下壓 (Tricep Pushdown)' },
    ]
  },
  BACK: {
    id: 'BACK',
    label: '背訓練日',
    subLabel: '背部肌群 / 肱二頭肌',
    color: 'text-amber-700',
    bgLight: 'bg-amber-50',
    bgDark: 'bg-amber-700',
    exercises: [
      { 
        id: 'lat_pulldown_over', 
        name: '正握下拉 (Lat Pulldown)',
        demoUrl: 'https://youtu.be/CAwf7n6Luuc'
      },
      { id: 'lat_pulldown_under', name: '反握下拉 (Reverse Lat Pulldown)' },
      { id: 'seated_row', name: '坐姿划船 (Seated Row)' },
    ]
  },
};
