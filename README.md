# urban-goggles
Tech Glossary Micro-Site

## Running Tests

This project uses Jest for unit testing. To run the tests:

### Install Dependencies
```bash
npm install
```

### Run Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Test Coverage
The test suite includes unit tests for the `filterGlossaryEntries` function, covering:
- Empty query handling
- Case-insensitive matching
- Filtering by term/title
- Filtering by tags/keywords
- Filtering by description
- Partial matches
- No matches found
- Whitespace trimming
