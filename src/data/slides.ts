import { ComponentType } from 'react'
import { TitleSlide } from '../slides/00-Title'
import { WhoAreYouSlide } from '../slides/01-WhoAreYou'
import { WhyPortfolioSlide } from '../slides/02-WhyPortfolio'
import { DisciplinesSlide } from '../slides/03-Disciplines'
import { InspirationSlide } from '../slides/04-Inspiration'
import { ToolsSlide } from '../slides/05-Tools'
import { VibeCodingSlide } from '../slides/06-VibeCoding'
import { HowItWorksSlide } from '../slides/07-HowItWorks'
import { GitHubSlide } from '../slides/08-GitHub'
import { ComponentsSlide } from '../slides/09-Components'
import { AdminSlide } from '../slides/10-Admin'
import { HowToStartSlide } from '../slides/11-HowToStart'
import { DownloadSlide } from '../slides/12-Download'
import { YourTurnSlide } from '../slides/13-YourTurn'
import { StarterPromptsSlide } from '../slides/14-StarterPrompts'
import { TipsSlide } from '../slides/15-Tips'
import { ContactSlide } from '../slides/16-Contact'

export interface SlideInfo {
  id: string
  title: string
  component: ComponentType
  variant: 'dark' | 'light'
}

export const SLIDES: SlideInfo[] = [
  { id: '00', title: 'Portfolio Workshop', component: TitleSlide, variant: 'dark' },
  { id: '01', title: 'Co delate?', component: WhoAreYouSlide, variant: 'light' },
  { id: '02', title: 'Proc portfolio?', component: WhyPortfolioSlide, variant: 'light' },
  { id: '03', title: 'Discipliny', component: DisciplinesSlide, variant: 'light' },
  { id: '04', title: 'Inspirace', component: InspirationSlide, variant: 'light' },
  { id: '05', title: 'Nastroje', component: ToolsSlide, variant: 'light' },
  { id: '06', title: 'Vibe Coding', component: VibeCodingSlide, variant: 'dark' },
  { id: '07', title: 'Jak to funguje', component: HowItWorksSlide, variant: 'light' },
  { id: '08', title: 'GitHub', component: GitHubSlide, variant: 'light' },
  { id: '09', title: 'Komponenty', component: ComponentsSlide, variant: 'light' },
  { id: '10', title: 'Admin', component: AdminSlide, variant: 'dark' },
  { id: '11', title: 'Jak zacit', component: HowToStartSlide, variant: 'light' },
  { id: '12', title: 'Stahujte', component: DownloadSlide, variant: 'light' },
  { id: '13', title: 'Ted vy', component: YourTurnSlide, variant: 'dark' },
  { id: '14', title: 'Startovni prompty', component: StarterPromptsSlide, variant: 'light' },
  { id: '15', title: 'Tipy', component: TipsSlide, variant: 'light' },
  { id: '16', title: 'Kontakt', component: ContactSlide, variant: 'dark' },
]

export const SLIDE_REGISTRY: Record<string, SlideInfo> = Object.fromEntries(
  SLIDES.map((s) => [s.id, s])
)
