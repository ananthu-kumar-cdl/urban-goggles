/**
 * Tech Glossary Data and Interactive Filtering
 * 
 * This file contains:
 * - Glossary entries data structure
 * - Dynamic rendering functions
 * - Search/filter functionality
 */

// Glossary entries data structure
const glossaryEntries = [
    {
        term: "API (Application Programming Interface)",
        description: "A set of protocols, routines, and tools for building software applications. APIs define how different software components should interact, enabling communication between different systems.",
        tags: ["Web Development", "Backend", "Integration", "REST", "HTTP"]
    },
    {
        term: "JavaScript",
        description: "A high-level, interpreted programming language that is one of the core technologies of the World Wide Web. It enables interactive web pages and is an essential part of web applications.",
        tags: ["Programming", "Frontend", "Web Development", "ES6", "Node.js"]
    },
    {
        term: "React",
        description: "A popular JavaScript library for building user interfaces, particularly web applications. Developed by Facebook, it uses a component-based architecture and virtual DOM for efficient rendering.",
        tags: ["Frontend", "JavaScript", "UI/UX", "Components", "Framework"]
    },
    {
        term: "Docker",
        description: "A platform that uses containerization technology to package applications and their dependencies into lightweight, portable containers. This ensures consistent behavior across different environments.",
        tags: ["DevOps", "Containers", "Deployment", "Virtualization", "CI/CD"]
    },
    {
        term: "Microservices",
        description: "An architectural approach where a large application is built as a suite of small, independent services that communicate over well-defined APIs. Each service focuses on a specific business capability.",
        tags: ["Architecture", "Backend", "Scalability", "Distributed Systems", "Cloud"]
    },
    {
        term: "GraphQL",
        description: "A query language and runtime for APIs that allows clients to request exactly the data they need. It provides a more efficient and flexible alternative to traditional REST APIs.",
        tags: ["API", "Backend", "Query Language", "Data Fetching", "Type System"]
    },
    {
        term: "TypeScript",
        description: "A superset of JavaScript that adds static type definitions. It helps catch errors during development and improves code maintainability and scalability for large applications.",
        tags: ["Programming", "JavaScript", "Type Safety", "Development", "Compiled"]
    },
    {
        term: "Kubernetes",
        description: "An open-source container orchestration platform that automates the deployment, scaling, and management of containerized applications. It helps manage complex distributed systems.",
        tags: ["DevOps", "Containers", "Orchestration", "Cloud", "Scalability"]
    }
];

/**
 * Renders a single glossary entry as an article element
 * @param {Object} entry - The glossary entry object
 * @returns {HTMLElement} The rendered article element
 */
function renderGlossaryEntry(entry) {
    const article = document.createElement('article');
    // Executive-friendly: clean, scannable, professional spacing
    article.className = 'glossary-entry bg-white rounded-lg shadow-sm p-5 hover:shadow-md transition-all border border-gray-200 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500';
    
    // Term (h3) - Executive review: prominent, scannable title
    const term = document.createElement('h3');
    term.className = 'text-lg font-bold text-gray-900 mb-2.5 leading-snug tracking-tight';
    term.textContent = entry.term;
    
    // Description (p) - Easy to scan, secondary information
    const description = document.createElement('p');
    description.className = 'text-gray-600 mb-3.5 leading-relaxed text-sm';
    description.textContent = entry.description;
    
    // Tags container - Executive review: clearly labeled, scannable
    const tagsContainer = document.createElement('div');
    tagsContainer.className = 'flex flex-wrap gap-1.5 items-center';
    
    // Create tag badges - Distinct, scannable labels
    entry.tags.forEach(tag => {
        const tagBadge = document.createElement('span');
        tagBadge.className = 'tag-badge inline-block px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-md cursor-pointer hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-colors border border-slate-300 uppercase tracking-wide';
        tagBadge.textContent = tag;
        tagBadge.setAttribute('data-tag', tag.toLowerCase());
        tagBadge.setAttribute('tabindex', '0');
        tagBadge.setAttribute('role', 'button');
        tagBadge.setAttribute('aria-label', `Filter by ${tag}`);
        tagsContainer.appendChild(tagBadge);
    });
    
    // Assemble the article
    article.appendChild(term);
    article.appendChild(description);
    article.appendChild(tagsContainer);
    
    return article;
}

/**
 * Renders all glossary entries to the container
 * @param {Array} entries - Array of glossary entry objects to render
 */
function renderGlossaryEntries(entries) {
    const container = document.getElementById('glossary-container');
    const emptyState = document.getElementById('empty-state');
    
    // Clear existing content
    container.innerHTML = '';
    
    if (entries.length === 0) {
        // Show empty state
        container.classList.add('hidden');
        emptyState.classList.remove('hidden');
    } else {
        // Hide empty state and show container
        container.classList.remove('hidden');
        emptyState.classList.add('hidden');
        
        // Render each entry
        entries.forEach(entry => {
            const article = renderGlossaryEntry(entry);
            container.appendChild(article);
        });
    }
    
    // Update results count
    updateResultsCount(entries.length);
}

/**
 * Updates the results count display
 * @param {number} count - Number of matching entries
 */
function updateResultsCount(count) {
    const resultsCount = document.getElementById('results-count');
    const totalEntries = glossaryEntries.length;
    
    if (count === totalEntries) {
        resultsCount.textContent = `Showing all ${totalEntries} entries`;
    } else {
        resultsCount.textContent = `Showing ${count} of ${totalEntries} entries`;
    }
}

/**
 * Filters glossary entries based on search query
 * Searches across term (title), description, and tags (keywords)
 * @param {string} query - The search query string
 * @returns {Array} Filtered array of glossary entries
 */
function filterGlossaryEntries(query) {
    // Return all entries if query is empty
    if (!query || query.trim() === '') {
        return glossaryEntries;
    }
    
    // Normalize search term for case-insensitive matching
    const searchTerm = query.toLowerCase().trim();
    
    return glossaryEntries.filter(entry => {
        // Search in term/title (case-insensitive)
        const termMatch = entry.term.toLowerCase().includes(searchTerm);
        
        // Search in description (case-insensitive)
        const descriptionMatch = entry.description.toLowerCase().includes(searchTerm);
        
        // Search in tags/keywords (case-insensitive)
        const tagsMatch = entry.tags.some(tag => 
            tag.toLowerCase().includes(searchTerm)
        );
        
        // Return entry if it matches in any field
        return termMatch || descriptionMatch || tagsMatch;
    });
}

/**
 * Handles search input events and performs instant filtering
 * Provides real-time search as user types
 */
function handleSearch() {
    const searchInput = document.getElementById('search-input');
    
    // Ensure search input exists before attaching listener
    if (!searchInput) {
        console.warn('Search input element not found');
        return;
    }
    
    // Add event listener for instant filtering on input
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        const filteredEntries = filterGlossaryEntries(query);
        renderGlossaryEntries(filteredEntries);
    });
}

/**
 * Handles tag badge clicks (optional: filter by tag)
 */
function handleTagClicks() {
    // Use event delegation for dynamically created tag badges
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('tag-badge')) {
            const tag = e.target.getAttribute('data-tag');
            const searchInput = document.getElementById('search-input');
            
            // Set search input to the clicked tag
            searchInput.value = tag;
            
            // Trigger search
            const filteredEntries = filterGlossaryEntries(tag);
            renderGlossaryEntries(filteredEntries);
        }
    });
}

/**
 * Initializes the glossary application
 * Sets up rendering, search, and interactive features
 */
function init() {
    // Render all entries on page load
    renderGlossaryEntries(glossaryEntries);
    
    // Set up search functionality (instant filtering)
    handleSearch();
    
    // Set up tag click functionality (filter by tag)
    handleTagClicks();
}

// Initialize when DOM is ready (only in browser environment)
if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
}

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        glossaryEntries,
        filterGlossaryEntries
    };
}

