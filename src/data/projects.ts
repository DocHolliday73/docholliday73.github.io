import type { Project } from '../types/project'
import imdbImage from '../assets/projects/imdb-results.svg'
import linkedListImage from '../assets/projects/linked-list.svg'
import electionImage from '../assets/projects/seat-distribution.png'
import automotiveImage from '../assets/projects/bmw-e39.jpg'
import focusBuddyImage from '../assets/projects/focus-buddy.png'

export const projects: Project[] = [
  {
    id: 'imdb',
    title: 'IMDb Sentiment Classification',
    category: 'Artificial Intelligence',
    description:
      'A natural language processing project that classifies movie reviews using TF-IDF feature extraction and Logistic Regression, establishing a baseline for future transformer models.',
    technologies: [
      'Python',
      'Scikit-learn',
      'NLP',
      'NumPy',
      'Jupyter',
      'React',
      'TypeScript',
    ],
    github:
      'https://github.com/DocHolliday73/transformer-text-classification',
    status: 'In Development',
    highlight: '89.47% test accuracy on 25,000 reviews',
    image: imdbImage,
    imageAlt: 'Confusion matrix and evaluation metrics for the IMDb sentiment classification baseline',
    hasDemo: true,
  },
  {
    id: 'data-structures',
    title: 'Data Structures & Algorithms in C',
    category: 'Software Development',
    description:
      'An independent C11 project implementing fundamental data structures with a focus on pointer manipulation, dynamic memory management, automated testing and algorithmic complexity.',
    technologies: [
      'C11',
      'Make',
      'ASan',
      'UBSan',
      'Algorithms',
    ],
    github:
      'https://github.com/DocHolliday73/data-structures-c',
    status: 'In Development',
    highlight: 'v0.1.0 — All linked-list tests passed',
    image: linkedListImage,
    imageAlt: 'Illustration of singly linked list nodes, values and next pointers',
    hasDemo: true,
  },
  {
    id: 'election-analysis',
    title: 'Canadian Federal Election Analysis',
    category: 'Data Analytics',
    description:
      'A team-based academic project exploring parliamentary representation, electoral competitiveness and regional demographics across the 2019 and 2021 Canadian federal elections. Served as QA and Testability Lead.',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Data Analysis',
    ],
    github:
      'https://github.com/DocHolliday73/canadian-election-analysis',
    status: 'Completed',
    highlight: '676 electoral district observations across two elections',
    image: electionImage,
    imageAlt: 'Seat distribution across the 2019 and 2021 Canadian federal elections',
    hasDemo: true,
  },
  {
    id: 'automotive',
    title: 'Automotive Diagnostics',
    category: 'Engineering & Diagnostics',
    description:
      'An independent technical portfolio documenting computerized diagnostics, electrical troubleshooting and mechanical repairs on a 2003 BMW E39 530i.',
    technologies: [
      'React',
      'TypeScript',
      'SVG',
      'BMW INPA',
      'OBD-II',
      'Electrical Diagnostics',
    ],
    github:
      'https://github.com/DocHolliday73/automotive-diagnostics',
    status: 'Ongoing',
    highlight: 'Real-world diagnostics and interactive vehicle instrumentation simulator',
    image: automotiveImage,
    imageAlt: 'BMW E39 530i used for independent automotive diagnostics and repair projects',
    hasDemo: true,
  },
  {
    id: 'focus-buddy',
    title: 'Focus Buddy',
    category: 'Software Development',
    description:
      'A lightweight Python command-line productivity application featuring focus sessions, randomized motivational reminders, session extensions and persistent task logging.',
    technologies: [
      'Python',
      'React',
      'TypeScript',
      'CLI',
      'Local Storage',
      'Unittest',
    ],
    github:
      'https://github.com/DocHolliday73/focus-buddy',
    status: 'Completed',
    highlight: 'Python CLI application with interactive web adaptation',
    image: focusBuddyImage,
    imageAlt: 'Focus Buddy Python command-line application running in Terminal',
    hasDemo: true,
  },
]