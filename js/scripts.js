if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(reg => console.log('Registro de SW exitoso', reg))
    .catch(err => console.warn('Error al tratar de registrar el sw', err))
}

function qsomos(){
    fetch ('/dancitoo/datos/quienessomos.json')
    .then( response => response.json() )
    .then( json => document.getElementById('display').innerHTML = json.titulo + "<br>" + json.contenido );
}

function servicios(){
    fetch ('/dancitoo/datos/servicios.json')
    .then( response => response.json() )
    .then( json => document.getElementById('display').innerHTML=json.titulo + "<br>" + json.contenido  );
}

function productos(){
    fetch ('/dancitoo/datos/productos.json')
    .then( response => response.json() )
    .then( json => document.getElementById('display').innerHTML=json.titulo + "<br>" + json.contenido );
}

