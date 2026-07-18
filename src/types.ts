export interface MetricItem {
  id: string;
  name: string;
  currentValue: string;
  targetValue: string;
  status: 'critical' | 'warning' | 'optimal';
  description: string;
}

export interface CodeSnippet {
  title: string;
  description: string;
  filename: string;
  language: string;
  beforeCode: string;
  afterCode: string;
}

export interface RecommendationItem {
  title: string;
  impact: 'High' | 'Medium' | 'Low';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  solution: string;
}

export interface SectionDetails {
  title: string;
  subtitle: string;
  metrics: MetricItem[];
  codeSnippets: CodeSnippet[];
  recommendations: RecommendationItem[];
}
