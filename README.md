# Family Tree MVP

A minimal but polished Family Tree web application that lets users visualize family relationships, add/edit people and relationships, and explore how everyone is connected.

## Features

- **Interactive Family Tree Visualization**: Drag and drop interface with React Flow
- **Relationship Engine**: Automatically computes complex relationships (grandparents, aunts/uncles, cousins, in-laws)
- **Click to Focus**: Click any person to see relationship badges on all other nodes
- **CRUD Operations**: Add, edit, and delete people and relationships
- **Data Import/Export**: JSON format with validation
- **Shareable URLs**: Compressed state in URL for easy sharing
- **Local Storage**: Automatic persistence of your family tree
- **Auto Layout**: Automatic tree arrangement with manual positioning support
- **Validation**: Cycle detection and data integrity checks

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand with localStorage persistence
- **Graph Visualization**: React Flow
- **Layout Engine**: Dagre
- **Validation**: Zod
- **Utilities**: nanoid, lz-string

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Deploy to GitHub Pages**:
   ```bash
   npm run deploy
   ```

## Data Model

The application uses a simple but powerful data model:

```typescript
type Person = {
  id: string;
  firstName: string;
  lastName?: string;
  sex?: "male" | "female" | "other";
  birthYear?: number;
  deathYear?: number;
  notes?: string;
};

type Relationship = 
  | { type: "parent"; parentId: string; childId: string }
  | { type: "spouse"; aId: string; bId: string };

type Family = {
  people: Person[];
  relationships: Relationship[];
};
```

## Relationship Types

The application automatically computes these relationship types:

- **Immediate Family**: Parents, Children, Siblings, Spouse
- **Extended Family**: Grandparents, Grandchildren, Aunts/Uncles, Nieces/Nephews, Cousins
- **In-Laws**: Parents-in-law, Children-in-law, Siblings-in-law

## Pages

- **/** - Main family tree visualization
- **/edit** - Add/edit people and relationships
- **/data** - Import/export and sharing functionality
- **/about** - Information about the application

## Sample Data

The application comes with a sample family tree featuring:
- 9 people across 3 generations
- Parent-child and spouse relationships
- Demonstrates various relationship types

## Development

### Project Structure

```
src/
├── components/          # React components
│   ├── GraphCanvas.tsx  # Main graph visualization
│   ├── PersonNode.tsx   # Custom node component
│   ├── Toolbar.tsx      # Graph controls
│   ├── PersonForm.tsx   # Person editing form
│   └── Navigation.tsx   # App navigation
├── pages/               # Page components
│   ├── GraphPage.tsx    # Main tree view
│   ├── EditPage.tsx     # Editor interface
│   ├── DataPage.tsx     # Data management
│   └── AboutPage.tsx    # About information
├── utils/               # Utility functions
│   ├── graph.ts         # Graph algorithms
│   ├── relations.ts     # Relationship computation
│   ├── layout.ts        # Auto-layout logic
│   └── io.ts           # Import/export utilities
├── store.ts            # Zustand state management
├── types.ts            # TypeScript definitions
└── main.tsx            # App entry point
```

### Key Algorithms

1. **Relationship Classification**: Rule-based system with priority ordering
2. **Cycle Detection**: DFS-based cycle detection for parent-child relationships
3. **Auto Layout**: Hierarchical layout using Dagre library
4. **Data Validation**: Zod schema validation with custom business rules

## Deployment

The application is configured for GitHub Pages deployment:

1. Update `vite.config.ts` with your repository name
2. Update `package.json` homepage field
3. Run `npm run deploy`

## Browser Support

- Modern browsers with ES2020 support
- Chrome, Firefox, Safari, Edge
- Mobile responsive design

## License

ISC License

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

Built with ❤️ using React and TypeScript