import { Code2, Layers, FileCode, Database, Globe,
   Cpu,
    Lock,
   Zap, 
  Sparkles,
  Clock3,
  Target,
  ArrowRight,
  Award,
  BookOpen, 
  Terminal,
   BarChart2, 
  Atom,
  LayoutDashboard,
  Trophy,
  Settings

} from 'lucide-react';

const ICON_MAP = { Code2, Layers, FileCode, Database, Globe, Cpu, Lock, Zap, Sparkles, Clock3, Target, ArrowRight, Award, BookOpen, Terminal, BarChart2, Atom, LayoutDashboard, Trophy, Settings };


export default function DynamicIcon({ name, ...props }) {
  const Icon = ICON_MAP[name] || Code2;

  return <Icon {...props} />;
}
