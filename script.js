async function loadResources() {
    const searchInput = document.getElementById('search');
    const resultsDiv = document.getElementById('results');

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
        displayResults(searchTerm);
    });

    let resources = [];
    async function getDirectories() {
        const directoryPath = '../IES_iCloud/_RECURSOS_EDUCATIVOS/GRUPOS';
        // Use OpenClaw API to read directories
        const response = await default_api.exec({
            command: `ls ${directoryPath}`
        });
        if (response.error) {
            console.error('Error reading directories:', response.error);
            return [];
        }
        return response.result.trim().split('\n');
    }
    
    async function loadMarkdown(dir) {
      const filePath = `../IES_iCloud/_RECURSOS_EDUCATIVOS/GRUPOS/${dir}/URLS.md`;
        // Use OpenClaw API to read files
        const response = await default_api.read({
            path : filePath
        });
        if (response.error) {
            console.error('Error reading markdown file', response.error);
            return null;
        }
        return response.content;
    }
    function parseMarkdown(markdownText) {
        const resources = [];
        const lines = markdownText.split('---');
        lines.forEach(section => {
            section = section.trim();
            if (!section) return;
            const titleMatch = section.match(/##\s*(.*?)\s*/);
            const linkMatch = section.match(/\[(.*?)\]\((.*?)\)/);
            if (titleMatch && linkMatch) {
                const title = titleMatch[1];
                const url = linkMatch[2];
                const description = section.split('\n').slice(2).join('\n').trim();
                resources.push({
                    title,
                    url,
                    description
                });
            }
        });
        return resources;
    }

    async function init() {
      const directories = await getDirectories();
      for (const dir of directories) {
        const markdownText = await loadMarkdown(dir);
        if (markdownText) {
          const parsed = parseMarkdown(markdownText);
          resources = resources.concat(parsed);
         }
      }
         displayResults();
 
    }
    function displayResults(searchTerm = '') {
        resultsDiv.innerHTML = '';
        const filteredResources = resources.filter(resource => {
            const term = searchTerm.toLowerCase();
            return (
                resource.title.toLowerCase().includes(term) ||
                resource.description.toLowerCase().includes(term)
            );
        });

        filteredResources.forEach(resource => {
            const resourceDiv = document.createElement('div');
            resourceDiv.classList.add('resource');
            resourceDiv.innerHTML = `
                <h2><a href="${resource.url}">${resource.title}</a></h2>
                <p>${resource.description}</p>
            `;
            resultsDiv.appendChild(resourceDiv);
        });
    }
    init();
}

loadResources();