# O Iluminado

Uma landing page sobre o filme *O Iluminado*, do Stanley Kubrick. Tem uma seção de herói com botões de trailer, um "sobre" contando a premissa do Hotel Overlook, uma área de abas com os momentos mais marcantes do filme (Hotel Overlook, Redrum, o labirinto, as gêmeas), a lista de personagens principais e um FAQ em formato de acordeão.

Esse projeto foi todo sobre JavaScript puro fazendo o trabalho que frameworks costumam fazer por baixo dos panos. As abas de "Momentos" e o acordeão do FAQ não usam nenhuma biblioteca — é só `addEventListener` trocando classes e o `style.display` na mão, escutando o clique, escondendo o conteúdo anterior e mostrando o novo. Também mexi com scroll: o cabeçalho começa escondido e só aparece depois que a pessoa rola a página além da altura do herói, e os links do menu dão scroll suave até a seção certa com `scrollIntoView`. E foi meu primeiro contato de verdade com um pipeline de build via Gulp — compilar SCSS pra CSS com sourcemap, minificar o JavaScript e otimizar as imagens, tudo automatizado com uma tarefa de `watch` rodando enquanto eu editava, em vez de eu ficar recompilando na mão toda hora.

Tecnologias e ferramentas usadas: HTML5, SCSS/Sass, JavaScript puro (sem framework) e Gulp 4 (com gulp-sass, gulp-uglify, gulp-imagemin e gulp-sourcemaps) como pipeline de build.
