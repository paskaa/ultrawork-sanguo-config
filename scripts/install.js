#!/usr/bin/env node

/**
 * UltraWork 三国军团调度系统 - 安装脚本
 * 自动将配置复制到 OpenCode 配置目录
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// 目标目录
const homeDir = process.env.USERPROFILE || process.env.HOME;
const opencodeDir = path.join(homeDir, '.opencode');
const localOpencodeDir = path.join(process.cwd(), '.opencode');

console.log('🏰 UltraWork 三国军团调度系统 - 安装中...\n');

// 确保目录存在
function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`📁 创建目录: ${dir}`);
  }
}

// 复制文件
function copyFile(src, dest) {
  const destDir = path.dirname(dest);
  ensureDir(destDir);
  fs.copyFileSync(src, dest);
  console.log(`📄 复制文件: ${path.basename(dest)}`);
}

// 复制目录
function copyDir(src, dest) {
  ensureDir(dest);
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      copyFile(srcPath, destPath);
    }
  }
}

// 主安装流程
function install() {
  // 1. 复制主配置
  console.log('\n📋 安装配置文件...');
  const configSrc = path.join(rootDir, 'config', 'ultrawork-sanguo.json');
  const configDest = path.join(opencodeDir, 'ultrawork-sanguo.json');
  if (fs.existsSync(configSrc)) {
    copyFile(configSrc, configDest);
  }
  
  // 2. 复制 skills
  console.log('\n📚 安装 Skills...');
  const skillsSrc = path.join(rootDir, 'skills');
  const skillsDest = path.join(opencodeDir, 'skills');
  if (fs.existsSync(skillsSrc)) {
    const skillDirs = fs.readdirSync(skillsSrc, { withFileTypes: true });
    for (const dir of skillDirs) {
      if (dir.isDirectory()) {
        const src = path.join(skillsSrc, dir.name);
        const dest = path.join(skillsDest, dir.name);
        copyDir(src, dest);
        console.log(`  ✅ ${dir.name}`);
      }
    }
  }
  
  // 3. 复制 commands
  console.log('\n⚡ 安装命令...');
  const commandsSrc = path.join(rootDir, 'commands');
  const commandsDest = path.join(localOpencodeDir, 'commands');
  if (fs.existsSync(commandsSrc)) {
    const commandFiles = fs.readdirSync(commandsSrc);
    for (const file of commandFiles) {
      const src = path.join(commandsSrc, file);
      const dest = path.join(commandsDest, file);
      copyFile(src, dest);
      console.log(`  ✅ /${file.replace('.md', '')}`);
    }
  }
  
  // 4. 更新 opencode.json
  console.log('\n⚙️ 更新 OpenCode 配置...');
  const opencodeJsonPath = path.join(process.cwd(), 'opencode.json');
  let config = {};
  
  if (fs.existsSync(opencodeJsonPath)) {
    const content = fs.readFileSync(opencodeJsonPath, 'utf-8');
    config = JSON.parse(content);
  }
  
  // 添加 skills 配置
  config.skills = config.skills || {};
  config.skills['zentao-workflow'] = {
    path: path.join(opencodeDir, 'skills', 'zentao-workflow').replace(/\\/g, '/'),
    enabled: true,
    priority: 1,
    description: '禅道任务处理工作流'
  };
  config.skills['manchong-monitor'] = {
    path: path.join(opencodeDir, 'skills', 'manchong-monitor').replace(/\\/g, '/'),
    enabled: true,
    priority: 10,
    description: '满宠 - 监察指挥官'
  };
  config.skills['chengyu-frontend-monitor'] = {
    path: path.join(opencodeDir, 'skills', 'chengyu-frontend-monitor').replace(/\\/g, '/'),
    enabled: true,
    priority: 11,
    description: '程昱 - 前端监控专家'
  };
  config.skills['jiaxu-backend-monitor'] = {
    path: path.join(opencodeDir, 'skills', 'jiaxu-backend-monitor').replace(/\\/g, '/'),
    enabled: true,
    priority: 12,
    description: '贾诩 - 后端监控专家'
  };
  
  // 设置默认 agent
  config.default_agent = 'zhugeliang';
  
  fs.writeFileSync(opencodeJsonPath, JSON.stringify(config, null, 2));
  console.log('  ✅ opencode.json 已更新');
  
  // 完成
  console.log('\n🎉 安装完成！\n');
  console.log('📖 可用命令:');
  console.log('   /zt <禅道URL>  - 处理禅道任务');
  console.log('   /uls           - 查看军团状态');
  console.log('   /ulw <任务>    - 分发任务给军团\n');
  console.log('💡 重启 OpenCode 以加载新配置\n');
}

install();