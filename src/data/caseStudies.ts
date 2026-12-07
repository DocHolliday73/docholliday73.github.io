import competitivenessImage from '../assets/projects/electoral-competitiveness.png'
import demographicImage from '../assets/projects/demographic-correlations.png'

interface CaseStudyImage {
  src: string
  alt: string
  caption: string
}

interface CaseStudy {
  overview: string
  objective: string
  methodology: string[]
  challenges: string[]
  results: string[]
  futureWork: string[]
  gallery?: CaseStudyImage[]
}

export const caseStudies: Record<string, CaseStudy | undefined> = {
  imdb: {
    overview:
      'A natural language processing project investigating classical machine learning and transformer-based approaches to binary sentiment classification.',

    objective:
      'Establish a measurable machine learning baseline for classifying IMDb movie reviews as positive or negative.',

    methodology: [
      'Explore the Stanford IMDb dataset and review class distributions.',
      'Extract textual features using TF-IDF with up to 20,000 unigram and bigram features.',
      'Train a Logistic Regression classifier using 25,000 training reviews.',
      'Evaluate the trained model against 25,000 independent test reviews.',
      'Analyze accuracy, precision, recall, F1 score and the confusion matrix.',
    ],

    challenges: [
      'Representing unstructured natural language as numerical features.',
      'Preventing data leakage by fitting the vectorizer exclusively on training data.',
      'Evaluating classification performance beyond overall accuracy.',
    ],

    results: [
      'Test accuracy: 89.47%.',
      'Precision: 89.14%.',
      'Recall: 89.89%.',
      'F1 score: 89.51%.',
      'Established a classical machine learning baseline for future experiments.',
      'Exported learned TF-IDF and Logistic Regression parameters for browser-based inference.',
      'Implemented an interactive sentiment classification demonstration using React and TypeScript.',
      'Verified browser inference against scikit-learn reference predictions.',
    ],

    futureWork: [
      'Implement a transformer-based sentiment classifier.',
      'Compare classical and transformer-based models.',
      'Expand browser inference validation across a larger evaluation dataset.',
      'Improve model-specific automated testing.',
      'Explore model optimization and transformer deployment.',
    ],
  },

  'data-structures': {
    overview:
      'An independent C11 library exploring fundamental data structures, algorithm implementation and low-level memory management.',

    objective:
      'Develop reusable data structure implementations while strengthening understanding of pointers, dynamic memory allocation and algorithmic complexity.',

    methodology: [
      'Define node and linked-list structures using C.',
      'Implement initialization, insertion, searching, removal and cleanup operations.',
      'Separate public interfaces from implementation files.',
      'Develop automated tests and a Make-based build workflow.',
      'Use AddressSanitizer and UndefinedBehaviorSanitizer to check tested execution paths.',
    ],

    challenges: [
      'Correctly managing dynamically allocated memory.',
      'Handling empty lists and node-removal edge cases.',
      'Maintaining consistent list-size information.',
      'Preventing invalid pointer access and memory leaks.',
    ],

    results: [
      'Released v0.1.0 with singly linked-list functionality.',
      'Passed the implemented linked-list tests.',
      'Completed sanitizer verification without reported errors in the tested scenarios.',
      'Established a modular foundation for additional data structures.',
    ],

    futureWork: [
      'Implement doubly linked lists, stacks and queues.',
      'Implement hash tables and binary search trees.',
      'Explore AVL trees, heaps and sorting algorithms.',
      'Add performance benchmarks and continuous integration.',
      'Develop an interactive browser-based data structure visualizer.',
    ],
  },

  'election-analysis': {
    overview:
      'A team-based academic data analysis project examining representation, electoral competitiveness and demographic characteristics in Canadian federal elections.',

    objective:
      'Investigate patterns in the 2019 and 2021 federal elections through quantitative analysis and data visualization.',

    methodology: [
      'Analyze federal election results across both election years.',
      'Examine candidate representation and parliamentary seat distribution.',
      'Investigate relationships between candidate counts and electoral competitiveness.',
      'Incorporate demographic information into exploratory analysis.',
      'Support validation, testing, documentation and visualization quality.',
    ],

    challenges: [
      'Maintaining consistency across datasets.',
      'Validating candidate and electoral district classifications.',
      'Interpreting statistical relationships without assuming causation.',
      'Presenting findings through readable visualizations.',
    ],

    results: [
      'Examined 676 electoral district observations across two elections.',
      'Developed visualizations for representation and electoral competitiveness.',
      'Contributed as QA and Testability Lead within the academic team.',
      'Documented methodology, findings and analytical limitations.',
    ],

    futureWork: [
      'Develop interactive data visualizations.',
      'Expand the analysis to additional election years.',
      'Improve reproducibility and validation of data processing.',
    ],

    gallery: [
      {
        src: competitivenessImage,
        alt: 'Canadian federal election competitiveness visualization',
        caption: 'Electoral competitiveness analysis',
      },
      {
        src: demographicImage,
        alt: 'Visualization of demographic correlations',
        caption: 'Exploratory demographic analysis',
      },
    ],
  },

  automotive: {
    overview:
      'A personal engineering portfolio documenting systematic mechanical, electrical and computerized diagnostics on a BMW E39 530i.',

    objective:
      'Apply structured fault isolation and practical engineering principles to identify and resolve automotive system faults.',

    methodology: [
      'Identify symptoms and establish possible causes.',
      'Use BMW INPA diagnostic software and available fault information.',
      'Inspect electrical connections and relevant mechanical components.',
      'Perform electrical measurements using a multimeter.',
      'Verify system operation after repair.',
    ],

    challenges: [
      'Distinguishing electrical faults from mechanical component failures.',
      'Diagnosing intermittent and interconnected system issues.',
      'Avoiding unnecessary component replacement.',
      'Documenting observations without overstating diagnostic certainty.',
    ],

    results: [
      'Documented practical automotive troubleshooting and repair procedures.',
      'Investigated a crank-no-start condition involving the fuel delivery system.',
      'Restored engine operation after fuel pump replacement and electrical reconnection.',
      'Developed practical experience in systematic electromechanical fault isolation.',
      'Developed a browser-based vehicle instrumentation simulator using React and TypeScript.',
      'Implemented simplified vehicle dynamics, SVG instrumentation and reducer-based state management.',
      'Implemented interactive fuel delivery, charging system and overheating fault scenarios.',
    ],

    futureWork: [
      'Expand the documented diagnostic case studies.',
      'Develop a structured maintenance and repair history.',
      'Improve the vehicle dynamics and thermal simulation.',
      'Explore simulated OBD-II data and diagnostic trouble codes.',
      'Add automated tests for simulation state transitions.',
    ],
  },

  'focus-buddy': {
    overview:
      'A lightweight Python command-line application designed to support focused work sessions and personal productivity.',

    objective:
      'Create a simple productivity tool that encourages task completion without unnecessary dependencies or interface complexity.',

    methodology: [
      'Implement timed focus sessions using Python.',
      'Display randomized motivational reminders during sessions.',
      'Allow users to extend focus sessions.',
      'Store task completion information using persistent file logging.',
      'Validate user input and test application functionality.',
    ],

    challenges: [
      'Managing countdown timing and user interaction.',
      'Handling invalid user input.',
      'Maintaining readable and persistent task logs.',
      'Keeping the application lightweight and easy to use.',
    ],

    results: [
    'Developed a functional Python command-line productivity application.',
    'Implemented persistent task logging.',
    'Added automated tests for the original Python application.',
    'Maintained a lightweight Python implementation without external runtime dependencies.',
    'Developed an interactive React and TypeScript web adaptation.',
    'Implemented configurable sessions, pause and resume controls, motivational reminders and browser-based session history.',
    ],

    futureWork: [
    'Add configurable break sessions.',
    'Introduce daily and weekly productivity analytics.',
    'Persist active sessions across page reloads.',
    'Add automated tests for the browser-based implementation.',
    'Explore optional notification and audio support.',
    ],
  },
}