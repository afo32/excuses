 const who = ['El perro', 'Mi abuela', 'El cartero', 'Mi pájaro', 'Un unicornio', 'El vecino', 'Mi hermano pequeño', 'Un hacker misterioso', 'El gato del vecindario', 'Un ninja'];
        const action = ['se comió', 'rompió', 'perdió', 'escondió', 'quemó', 'borró', 'mojó', 'congeló', 'encriptó', 'teletransportó'];
        const what = ['mi tarea', 'mi teléfono', 'el coche', 'el proyecto', 'las llaves', 'el portátil', 'la presentación', 'el informe', 'la memoria USB', 'los apuntes'];
        const when = ['antes de clase', 'mientras dormía', 'durante el almuerzo', 'mientras hacía ejercicio', 'en la ducha', 'durante la videollamada', 'en el autobús', 'en la fiesta', 'durante la tormenta', 'en el concierto'];
        
        function generateExcuse() {
            const randomWho = who[Math.floor(Math.random() * who.length)];
            const randomAction = action[Math.floor(Math.random() * action.length)];
            const randomWhat = what[Math.floor(Math.random() * what.length)];
            const randomWhen = when[Math.floor(Math.random() * when.length)];
            
            const excuse = `${randomWho} ${randomAction} ${randomWhat} ${randomWhen}`;
    document.getElementById('excuse').textContent = excuse;
}
document.addEventListener('DOMContentLoaded', function() {
    generateExcuse();
    
    document.getElementById('generateBtn').addEventListener('click', generateExcuse);
});