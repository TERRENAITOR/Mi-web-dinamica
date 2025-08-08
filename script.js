fetch('config.json')
    .then(res=> res.json())
    .then(config =>{
        // Titulo
        document.getElementById('site-title').textContent = config.siteTitle;

        // Menu de navegacion
        const nav = document.getElementById('nav-menu');
        config.sections.forEach(sec =>{
            const li = document.createElement('li');
            li.innerHTML = `<a href="#${sec.id}">${sec.title}</a>`;
            nav.appendChild(li);
        })

        //Secciones
        const main = document.getElementById('content');
        config.sections.forEach(sec =>{
            const section = document.createElement('section');
            section.id = sec.id;
            section.innerHTML = `<h2>${sec.title}</h2><p>${sec.content}</p>`;
            main.appendChild(section);
        });
    })
    .catch(err => console.error('Error cargando config', err));