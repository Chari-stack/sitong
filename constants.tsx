
import React from 'react';
import { GameStage, StageConfig } from './types';
import { 
  Shirt, Utensils, FerrisWheel, MoonStar, 
  Music, BookOpen, Smile, 
  ChefHat, Crown, Pizza, IceCream, Carrot,
  Play
} from 'lucide-react';

export const BASE_CHARACTER_DESC = "A cute, high-quality 3D render of a chibi little girl, 4-5 years old, big eyes, soft lighting.";

export const STAGE_CONFIGS: Record<GameStage, StageConfig> = {
  [GameStage.Intro]: {
    title: "欢迎来到萌宠日记",
    description: "准备好领养你的专属萌宠了吗？",
    choices: [
      {
        id: 'start',
        label: '开始',
        icon: <Play className="w-8 h-8" />,
        promptSuffix: "",
        narrativePrompt: "我们开始了新的旅程！",
      }
    ]
  },
  [GameStage.Dress]: {
    title: "挑选装扮",
    description: "为你的萌宠选一套可爱的衣服吧！",
    choices: [
      {
        id: 'dress_princess',
        label: '公主裙',
        icon: <Crown className="w-8 h-8" />,
        category: 'outfit',
        promptSuffix: "wearing a fluffy pink princess dress with a tiara",
        narrativePrompt: "哇，看起来像个小公主！"
      },
      {
        id: 'dress_casual',
        label: '休闲服',
        icon: <Shirt className="w-8 h-8" />,
        category: 'outfit',
        promptSuffix: "wearing a yellow t-shirt and blue denim overalls",
        narrativePrompt: "这身衣服真有活力！"
      },
      {
        id: 'dress_chef',
        label: '小厨师',
        icon: <ChefHat className="w-8 h-8" />,
        category: 'outfit',
        promptSuffix: "wearing a white chef coat and hat",
        narrativePrompt: "是要做大餐吗？"
      },
      {
         id: 'dress_dino',
         label: '恐龙睡衣',
         icon: <Smile className="w-8 h-8" />,
         category: 'outfit',
         promptSuffix: "wearing a green dinosaur onesie pajama",
         narrativePrompt: "吼！我是小恐龙！"
      }
    ]
  },
  [GameStage.Eat]: {
    title: "午餐时间",
    description: "肚子饿了，吃点什么好呢？",
    choices: [
      {
        id: 'food_pizza',
        label: '披萨',
        icon: <Pizza className="w-8 h-8" />,
        category: 'food',
        promptSuffix: "eating a slice of pepperoni pizza",
        narrativePrompt: "披萨真香啊！"
      },
      {
        id: 'food_icecream',
        label: '冰淇淋',
        icon: <IceCream className="w-8 h-8" />,
        category: 'food',
        promptSuffix: "holding a colorful ice cream cone",
        narrativePrompt: "冰冰凉凉的真好吃！"
      },
      {
        id: 'food_carrot',
        label: '胡萝卜',
        icon: <Carrot className="w-8 h-8" />,
        category: 'food',
        promptSuffix: "holding a fresh orange carrot",
        narrativePrompt: "健康的饮食很重要哦！"
      }
    ]
  },
  [GameStage.Play]: {
    title: "游乐时间",
    description: "接下来去哪里玩呢？",
    choices: [
      {
        id: 'play_park',
        label: '游乐园',
        icon: <FerrisWheel className="w-8 h-8" />,
        category: 'place',
        promptSuffix: "at an amusement park with ferris wheel in background",
        narrativePrompt: "游乐园里充满了欢声笑语！"
      },
      {
        id: 'play_music',
        label: '听音乐',
        icon: <Music className="w-8 h-8" />,
        category: 'action',
        promptSuffix: "wearing headphones and listening to music",
        narrativePrompt: "陶醉在美妙的音乐中。"
      },
      {
        id: 'play_read',
        label: '读书',
        icon: <BookOpen className="w-8 h-8" />,
        category: 'action',
        promptSuffix: "sitting and reading a picture book",
        narrativePrompt: "读书是最好的休息。"
      }
    ]
  },
  [GameStage.Sleep]: {
    title: "晚安",
    description: "天黑了，该休息了。",
    choices: [
      {
        id: 'sleep_bed',
        label: '睡觉',
        icon: <MoonStar className="w-8 h-8" />,
        category: 'action',
        promptSuffix: "sleeping in a cozy bed, night time",
        narrativePrompt: "做个好梦，晚安！"
      }
    ]
  },
  [GameStage.Finished]: {
    title: "完成",
    description: "你已经把萌宠照顾得很好了！",
    choices: []
  }
};