export interface TimelineEvent {
  id: string;
  number: string;
  title: string;
  year: string;
  devDescription: string;
  bizDescription: string;
  tags: string[];
  accent: 'indigo' | 'emerald' | 'amber';
  placeholderType: 'sarasell' | 'linkedin' | 'mockit' | 'innov8' | 'fintech' | 'orientation';
  image?: string;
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

export interface FacultyMember {
  id: string;
  name: string;
  qualification: string;
  designation: string;
  department: string;
  email: string;
  photo: string;
  initials: string;
}
