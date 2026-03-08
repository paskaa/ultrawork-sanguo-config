/**
 * UltraWork 三国军团调度系统
 * OpenCode Agent 配置、Skills 和工作流
 */

export const VERSION = '1.0.0';
export const NAME = 'ultrawork-sanguo-config';

export const agents = {
  // 主帅
  zhugeliang: {
    name: '诸葛亮 (孔明)',
    role: 'orchestrator',
    model: 'bailian/glm-5',
    description: '主调度器，运筹帷幄，调兵遣将'
  },
  
  // 大都督
  zhouyu: {
    name: '周瑜 (公瑾)',
    role: 'planner',
    model: 'bailian/glm-5',
    description: '战略规划专家'
  },
  zhaoyun: {
    name: '赵云 (子龙)',
    role: 'executor',
    model: 'bailian/qwen3.5-plus',
    description: '深度执行者，攻坚克难'
  },
  simayi: {
    name: '司马懿 (仲达)',
    role: 'explorer',
    model: 'bailian/MiniMax-M2.5',
    description: '情报官，代码搜索，信息收集'
  },
  guanyu: {
    name: '关羽 (云长)',
    role: 'reviewer',
    model: 'bailian/qwen3.5-plus',
    description: '质量守护者，Code Review'
  },
  zhangfei: {
    name: '张飞 (翼德)',
    role: 'quickfixer',
    model: 'bailian/MiniMax-M2.5',
    description: '快速突击者，Bug修复'
  },
  manchong: {
    name: '满宠 (伯宁)',
    role: 'monitor_commander',
    model: 'bailian/glm-5',
    description: '监察指挥官，统筹监控全局'
  },
  
  // 部将
  gaoshun: { name: '高顺', role: 'frontend_specialist' },
  chendao: { name: '陈到', role: 'backend_specialist' },
  lusu: { name: '鲁肃 (子敬)', role: 'resource_planner' },
  huanggai: { name: '黄盖', role: 'implementer' },
  guanping: { name: '关平', role: 'code_reviewer' },
  zhoucang: { name: '周仓', role: 'security_checker' },
  leixu: { name: '雷绪', role: 'quick_locator' },
  wulan: { name: '吴兰', role: 'quick_fixer' },
  chengyu: { name: '程昱 (仲德)', role: 'frontend_monitor' },
  jiaxu: { name: '贾诩 (文和)', role: 'backend_monitor' }
};

export const categories = {
  'visual-engineering': {
    description: '攻城拔寨 - 前端、UI/UX',
    primaryAgent: 'zhaoyun',
    supportAgents: ['gaoshun']
  },
  'deep': {
    description: '深入敌阵 - 深度自主调研与执行',
    primaryAgent: 'zhaoyun',
    supportAgents: ['simayi', 'chendao']
  },
  'quick': {
    description: '速战速决 - 单文件修改、小修复',
    primaryAgent: 'zhangfei',
    supportAgents: ['leixu', 'wulan']
  },
  'ultrabrain': {
    description: '运筹帷幄 - 复杂逻辑、架构决策',
    primaryAgent: 'zhouyu',
    supportAgents: ['lusu', 'huanggai']
  },
  'review': {
    description: '质量把关 - 代码审查',
    primaryAgent: 'guanyu',
    supportAgents: ['guanping', 'zhoucang']
  },
  'explore': {
    description: '情报侦察 - 代码搜索',
    primaryAgent: 'simayi',
    supportAgents: ['simashi']
  },
  'monitor': {
    description: '监察守望 - 实时监控',
    primaryAgent: 'manchong',
    supportAgents: ['chengyu', 'jiaxu']
  }
};

export default {
  VERSION,
  NAME,
  agents,
  categories
};