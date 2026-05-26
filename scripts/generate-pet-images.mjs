// ============================================================
// 像素风宠物图片生成脚本 (DALL-E 3)
//
// 用法:
//   1. 设置环境变量: set OPENAI_API_KEY=sk-xxx
//   2. 运行: node scripts/generate-pet-images.mjs
//
// 每次运行默认生成 3 只宠物的 4 阶段图片 (共12张)
// 已存在的图片会自动跳过，方便断点续传
// ============================================================

import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const ASSETS_DIR = path.join(PROJECT_ROOT, 'public', 'assets', 'pets');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// ============================================================
// 像素风 Prompt 模板
// ============================================================

const PIXEL_STYLE = [
  'pixel art',
  '16-bit retro game sprite',
  'clean pixel edges',
  'limited color palette',
  'game asset on transparent background',
  'SNES style',
  'centered',
  'no text, no watermark, no UI',
].join(', ');

/**
 * 为每个阶段构建最终 prompt
 * @param {{ name: string, stageName: string, description: string }} params
 */
function buildPrompt({ name, stageName, description }) {
  return `${PIXEL_STYLE}. A mechanical pixel-art creature: ${name} (${stageName}). ${description}`;
}

// ============================================================
// 3只宠物 × 4阶段 = 12张图
// ============================================================

const PETS = [
  {
    id: 'binary_dragon',
    name: 'Cybero Rex (赛博暴龙)',
    stages: [
      {
        stage: 1,
        name: 'Proto Core (数据核心)',
        desc: 'A fist-sized dark golden mechanical sphere with binary engravings (0 and 1 patterns), internal gears slowly rotating visible through a small window, four tiny servo cables extending like tentacles, blue LED glow.',
      },
      {
        stage: 2,
        name: 'Frame Assembly (铁甲幼龙)',
        desc: 'A 35cm tall baby mecha dinosaur, riveted steel plates forming stubby limbs, two rows of heat sink fins on its back that open and close, tail tip has an inactive laser pointer, eyes are two red LEDs, cute but mechanical.',
      },
      {
        stage: 3,
        name: 'Full Armor (加特林暴龙)',
        desc: 'A 2.5 meter tall fierce mecha T-Rex, both arms equipped with six-barrel rotary gatling guns, shoulder-mounted twin missile pods, titanium alloy scales covering the body, a glowing energy reactor embedded in the chest, heavy and intimidating.',
      },
      {
        stage: 4,
        name: 'Ultimate Machine (毁灭龙皇)',
        desc: 'A 10-meter tall ultimate mecha dragon king, wearing an energy crown, back-mounted 8-barrel plasma cannon array, tail tip is a foldable orbital railgun, surrounded by blue quantum energy rings, apocalyptic war machine, epic scale.',
      },
    ],
  },
  {
    id: 'cotton_cat',
    name: 'Quantum Cat Exo (量子猫机甲)',
    stages: [
      {
        stage: 1,
        name: 'Proto Core (量子猫核心)',
        desc: 'A fingernail-sized glowing quantum crystal, warm and soft pink-purple light, sitting on a small magnetic levitation ring, delicate and cute, tiny sparkles around it.',
      },
      {
        stage: 2,
        name: 'Frame Assembly (光子猫机甲)',
        desc: 'A small cat-shaped mecha woven from fiber optic strands, each strand is a programmable light path, eyes are two tiny OLED screens showing cute expressions, tail tip has a laser projector, adorable glowing kitten robot.',
      },
      {
        stage: 3,
        name: 'Full Armor (月光战甲猫)',
        desc: 'A cat mecha covered in moon-white curved armor plates, soft quantum glow between plate gaps, two crescent-shaped energy shield generators on shoulders, elegant and graceful like dancing under moonlight, feminine mecha design.',
      },
      {
        stage: 4,
        name: 'Ultimate Machine (星河猫神)',
        desc: 'The ultimate photon mecha cat, body radiating galaxy-like soft light, tail transformed into a ribbon of thousands of tiny star lights, protective force field like a small nebula surrounding it, the most beautiful mecha companion, divine cat entity.',
      },
    ],
  },
  {
    id: 'pixel_ninja',
    name: 'Shadow Mech Shinobi (暗影机甲忍)',
    stages: [
      {
        stage: 1,
        name: 'Proto Core (光学迷彩核心)',
        desc: 'A deep purple octahedron prism core, surrounded by floating micro polarizer lens arrays, faint visual distortion around it showing light-bending capability, dark and mysterious, ninja tech.',
      },
      {
        stage: 2,
        name: 'Frame Assembly (轻装忍甲)',
        desc: 'A 1.5m tall lightweight humanoid ninja mecha, matte light-absorbing coating on surface, silent servo motors at joints, right wrist conceals an electromagnetic shuriken launcher, sleek and stealthy, dark gray and purple color scheme.',
      },
      {
        stage: 3,
        name: 'Full Armor (双刃突袭机甲)',
        desc: 'A full stealth spec ninja mecha, back-mounted dual high-frequency vibrating alloy blades deployed, optical camouflage system partially active showing translucent body, dynamic battle pose, purple energy trails from blades.',
      },
      {
        stage: 4,
        name: 'Ultimate Machine (暗影将军)',
        desc: 'The ultimate stealth war machine, full body nano light-absorbing armor absorbing 99.9% electromagnetic waves, six floating blades orbiting around it, barely visible silhouette against dark background, supreme ninja master, menacing aura.',
      },
    ],
  },
];

// ============================================================
// 下载图片
// ============================================================

async function downloadImage(url, filePath) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`下载失败: ${response.status}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(filePath, buffer);
}

// ============================================================
// 主流程
// ============================================================

async function main() {
  if (!process.env.OPENAI_API_KEY) {
    console.error('❌ 请先设置环境变量: set OPENAI_API_KEY=sk-xxx');
    process.exit(1);
  }

  let totalGenerated = 0;
  let totalSkipped = 0;

  for (const pet of PETS) {
    const petDir = path.join(ASSETS_DIR, pet.id);
    fs.mkdirSync(petDir, { recursive: true });

    for (const stage of pet.stages) {
      const fileName = `stage-${stage.stage}.png`;
      const filePath = path.join(petDir, fileName);

      // 跳过已存在的图片
      if (fs.existsSync(filePath) && fs.statSync(filePath).size > 0) {
        console.log(`⏭️  跳过 (已存在): ${pet.id}/${fileName}`);
        totalSkipped++;
        continue;
      }

      const prompt = buildPrompt({
        name: pet.name,
        stageName: stage.name,
        description: stage.desc,
      });

      console.log(`\n🎨 生成中: ${pet.id}/${fileName}`);
      console.log(`   Prompt: ${prompt.slice(0, 120)}...`);

      try {
        const response = await openai.images.generate({
          model: 'dall-e-3',
          prompt,
          n: 1,
          size: '1024x1024',
          quality: 'standard',
        });

        const imageUrl = response.data[0].url;
        if (!imageUrl) {
          console.error(`   ❌ 未获取到图片URL`);
          continue;
        }

        await downloadImage(imageUrl, filePath);
        console.log(`   ✅ 已保存: ${filePath}`);
        totalGenerated++;
      } catch (error) {
        console.error(`   ❌ 生成失败: ${error.message}`);
      }
    }
  }

  console.log(`\n========================================`);
  console.log(`✨ 完成! 生成 ${totalGenerated} 张, 跳过 ${totalSkipped} 张`);
  console.log(`========================================`);
}

main().catch(console.error);
