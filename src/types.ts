export interface TimelineEvent {
  id: string;
  number: string;
  title: string;
  year: string;
  devDescription: string;
  bizDescription: string;
  tags: string[];
  accent: 'indigo' | 'emerald' | 'amber';
  placeholderType: 'sarasell' | 'mockit' | 'innov8' | 'fintech' | 'orientation';
  photoCaption: string;
  extra?: boolean;
}

export interface SymposiumTrack {
  id: string;
  title: string;
  iconName: 'bot' | 'file-text' | 'bug' | 'trending-up' | 'gavel' | 'search';
  devSummary: string;
  bizSummary: string;
  category: string;
  teamSize: string;
  rubric: string[];
}

export interface LeaderMember {
  name: string;
  role: string;
  focus: string;
  initials: string;
  tone: 'indigo' | 'emerald' | 'amber';
}
