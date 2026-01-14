// ============================================
// GUIDE COMPLET JAVASCRIPT MODERNE
// Concepts: ES6+, DOM, Async/Await, Fetch API
// ============================================

// Attendre que le DOM soit complètement chargé
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM chargé - Initialisation de l\'application');
    
    // Initialiser l'application
    initApp();
});

// ============================================
// 1. VARIABLES ES6+ (LET, CONST) ET FONCTIONS FLÉCHÉES
// ============================================

/**
 * Démonstration des variables let/const et fonctions fléchées
 */
function demonstrateES6() {
    // Utilisation de const pour les valeurs qui ne changent pas
    const APP_NAME = 'JS Master';
    const PI = 3.14159;
    
    // Utilisation de let pour les variables qui peuvent changer
    let counter = 0;
    let currentSection = 'es6';
    
    // Fonction classique
    function multiply(a, b) {
        return a * b;
    }
    
    // Fonction fléchée (équivalente)
    const multiplyArrow = (a, b) => a * b;
    
    // Fonction fléchée avec plusieurs lignes
    const calculateTotal = (price, quantity, tax = 0.2) => {
        const subtotal = price * quantity;
        const taxAmount = subtotal * tax;
        return subtotal + taxAmount;
    };
    
    console.log(`Application: ${APP_NAME}`);
    console.log(`Multiplication classique: ${multiply(5, 3)}`);
    console.log(`Multiplication fléchée: ${multiplyArrow(5, 3)}`);
    console.log(`Total avec taxe: ${calculateTotal(100, 2)}`);
    
    // Retourner les fonctions pour les utiliser ailleurs
    return { multiply, multiplyArrow, calculateTotal };
}

// ============================================
// 2. DESTRUCTURING, SPREAD ET REST OPERATORS
// ============================================

/**
 * Démonstration du destructuring et des opérateurs spread/rest
 */
function demonstrateDestructuring() {
    // Destructuring d'objet
    const user = {
        id: 1,
        name: 'Alice',
        email: 'alice@example.com',
        age: 28,
        address: {
            city: 'Paris',
            country: 'France'
        }
    };
    
    // Extraction de propriétés
    const { name, email, age } = user;
    console.log(`Utilisateur: ${name}, ${email}, ${age} ans`);
    
    // Destructuring avec alias
    const { name: nom, email: courriel } = user;
    
    // Destructuring imbriqué
    const { address: { city, country } } = user;
    console.log(`Ville: ${city}, Pays: ${country}`);
    
    // Destructuring de tableau
    const colors = ['rouge', 'vert', 'bleu', 'jaune'];
    const [firstColor, secondColor, ...otherColors] = colors;
    console.log(`Première couleur: ${firstColor}`);
    console.log(`Autres couleurs: ${otherColors.join(', ')}`);
    
    // Spread operator pour les tableaux
    const fruits = ['pomme', 'banane'];
    const moreFruits = ['orange', 'fraise', ...fruits];
    console.log(`Fruits: ${moreFruits.join(', ')}`);
    
    // Spread operator pour les objets
    const userWithPhone = {
        ...user,
        phone: '0123456789',
        age: 29 // Remplace la propriété age existante
    };
    
    // Rest parameter dans les fonctions
    const sumAll = (...numbers) => {
        return numbers.reduce((total, num) => total + num, 0);
    };
    
    console.log(`Somme: ${sumAll(1, 2, 3, 4, 5)}`);
    
    return { userWithPhone, sumAll };
}

// ============================================
// 3. CLASSES ES6 ET MÉTHODES D'OBJET
// ============================================

/**
 * Démonstration des classes ES6
 */
function demonstrateClasses() {
    // Définition d'une classe
    class Person {
        constructor(name, age) {
            this.name = name;
            this.age = age;
            this.id = Date.now(); // ID unique
        }
        
        // Méthode d'instance
        greet() {
            return `Bonjour, je m'appelle ${this.name} et j'ai ${this.age} ans.`;
        }
        
        // Méthode statique
        static compareAge(person1, person2) {
            return person1.age - person2.age;
        }
        
        // Getter
        get isAdult() {
            return this.age >= 18;
        }
        
        // Setter
        set birthday(newAge) {
            if (newAge > this.age) {
                this.age = newAge;
                console.log(`Joyeux anniversaire ${this.name}! Vous avez maintenant ${this.age} ans.`);
            }
        }
    }
    
    // Héritage
    class Developer extends Person {
        constructor(name, age, languages = []) {
            super(name, age); // Appel du constructeur parent
            this.languages = languages;
        }
        
        // Surcharge de méthode
        greet() {
            return `${super.greet()} Je suis développeur et je connais ${this.languages.join(', ')}.`;
        }
        
        // Nouvelle méthode
        addLanguage(language) {
            if (!this.languages.includes(language)) {
                this.languages.push(language);
            }
            return this.languages;
        }
    }
    
    // Utilisation des classes
    const alice = new Person('Alice', 25);
    const bob = new Developer('Bob', 30, ['JavaScript', 'Python']);
    
    console.log(alice.greet());
    console.log(bob.greet());
    console.log(`Alice est adulte? ${alice.isAdult}`);
    
    bob.birthday = 31;
    bob.addLanguage('TypeScript');
    console.log(bob.greet());
    
    return { Person, Developer, alice, bob };
}

// ============================================
// 4. MANIPULATION DU DOM
// ============================================

/**
 * Gestion de la navigation entre sections
 */
function setupNavigation() {
    // Sélectionner tous les boutons de navigation
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.section');
    
    // Ajouter un écouteur d'événement à chaque bouton
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Récupérer la section cible depuis l'attribut data-section
            const targetSection = this.getAttribute('data-section');
            
            // Retirer la classe active de tous les boutons et sections
            navButtons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué et à la section correspondante
            this.classList.add('active');
            document.getElementById(targetSection).classList.add('active');
            
            // Sauvegarder la section active dans le localStorage
            localStorage.setItem('activeSection', targetSection);
            
            console.log(`Section changée: ${targetSection}`);
        });
    });
    
    // Restaurer la section active depuis le localStorage
    const savedSection = localStorage.getItem('activeSection');
    if (savedSection) {
        const buttonToActivate = document.querySelector(`.nav-btn[data-section="${savedSection}"]`);
        if (buttonToActivate) {
            buttonToActivate.click();
        }
    }
}

/**
 * Zone interactive pour la manipulation du DOM
 */
function setupDOMInteractive() {
    const colorBox = document.getElementById('color-box');
    const counterElement = document.getElementById('counter');
    const changeColorBtn = document.getElementById('change-color');
    const incrementBtn = document.getElementById('increment');
    const addElementBtn = document.getElementById('add-element');
    const resetBtn = document.getElementById('reset');
    const elementContainer = document.getElementById('element-container');
    
    let counter = 0;
    
    // Fonction pour générer une couleur aléatoire
    const getRandomColor = () => {
        const colors = [
            '#4361ee', '#3a0ca3', '#f72585', '#4cc9f0',
            '#7209b7', '#f8961e', '#2a9d8f', '#e63946'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    };
    
    // Changer la couleur de la boîte
    changeColorBtn.addEventListener('click', () => {
        const newColor = getRandomColor();
        colorBox.style.backgroundColor = newColor;
        colorBox.style.backgroundImage = 'none';
        
        // Ajouter un effet de transition
        colorBox.style.transition = 'background-color 0.5s ease';
        
        console.log(`Couleur changée: ${newColor}`);
    });
    
    // Incrémenter le compteur
    incrementBtn.addEventListener('click', () => {
        counter++;
        counterElement.textContent = counter;
        
        // Ajouter un effet visuel
        counterElement.style.transform = 'scale(1.2)';
        setTimeout(() => {
            counterElement.style.transform = 'scale(1)';
        }, 200);
        
        console.log(`Compteur: ${counter}`);
    });
    
    // Ajouter un nouvel élément
    addElementBtn.addEventListener('click', () => {
        // Créer un nouvel élément
        const newElement = document.createElement('div');
        newElement.className = 'new-element';
        newElement.textContent = `Élément ${elementContainer.children.length + 1} créé à ${new Date().toLocaleTimeString()}`;
        
        // Ajouter un style
        newElement.style.backgroundColor = getRandomColor();
        newElement.style.color = 'white';
        newElement.style.padding = '10px';
        newElement.style.margin = '5px 0';
        newElement.style.borderRadius = '5px';
        newElement.style.opacity = '0';
        
        // Ajouter au conteneur
        elementContainer.appendChild(newElement);
        
        // Animation d'apparition
        setTimeout(() => {
            newElement.style.transition = 'opacity 0.5s ease';
            newElement.style.opacity = '1';
        }, 10);
        
        // Ajouter un événement pour supprimer l'élément au clic
        newElement.addEventListener('click', function() {
            this.style.opacity = '0';
            setTimeout(() => {
                if (this.parentNode) {
                    this.parentNode.removeChild(this);
                }
            }, 500);
        });
        
        console.log('Nouvel élément ajouté');
    });
    
    // Réinitialiser
    resetBtn.addEventListener('click', () => {
        // Réinitialiser le compteur
        counter = 0;
        counterElement.textContent = counter;
        
        // Réinitialiser la couleur
        colorBox.style.background = 'linear-gradient(45deg, var(--primary), var(--accent))';
        
        // Supprimer tous les éléments créés
        while (elementContainer.firstChild) {
            elementContainer.removeChild(elementContainer.firstChild);
        }
        
        console.log('Zone interactive réinitialisée');
    });
}

// ============================================
// 5. ASYNC/AWAIT ET PROMESSES
// ============================================

/**
 * Simuler une tâche asynchrone avec un délai
 * @param {string} taskName - Nom de la tâche
 * @param {number} duration - Durée en millisecondes
 * @returns {Promise<string>} - Promesse résolue avec le nom de la tâche
 */
const simulateAsyncTask = (taskName, duration) => {
    return new Promise((resolve, reject) => {
        console.log(`Début de la tâche: ${taskName}`);
        
        // Simuler une défaillance aléatoire (10% de chance)
        const shouldFail = Math.random() < 0.1;
        
        setTimeout(() => {
            if (shouldFail) {
                reject(new Error(`La tâche "${taskName}" a échoué`));
            } else {
                console.log(`Fin de la tâche: ${taskName}`);
                resolve(`Résultat de ${taskName}`);
            }
        }, duration);
    });
};

/**
 * Zone interactive pour Async/Await
 */
function setupAsyncInteractive() {
    const statusBox = document.getElementById('async-status');
    const progressBar = document.getElementById('progress-bar');
    const logElement = document.getElementById('async-log');
    const startSingleBtn = document.getElementById('start-single');
    const startParallelBtn = document.getElementById('start-parallel');
    const startSequenceBtn = document.getElementById('start-sequence');
    const resetAsyncBtn = document.getElementById('reset-async');
    
    // Fonction pour ajouter un message au log
    const addLogMessage = (message, type = 'info') => {
        const timestamp = new Date().toLocaleTimeString();
        const messageElement = document.createElement('div');
        messageElement.textContent = `[${timestamp}] ${message}`;
        
        // Colorer selon le type
        if (type === 'error') {
            messageElement.style.color = '#e63946';
        } else if (type === 'success') {
            messageElement.style.color = '#4cc9f0';
        }
        
        logElement.appendChild(messageElement);
        
        // Faire défiler vers le bas
        logElement.scrollTop = logElement.scrollHeight;
    };
    
    // Tâche simple
    startSingleBtn.addEventListener('click', async () => {
        try {
            statusBox.innerHTML = '<p>Exécution d\'une tâche simple...</p>';
            progressBar.style.width = '0%';
            addLogMessage('Début d\'une tâche simple', 'info');
            
            // Simuler une progression
            for (let i = 0; i <= 100; i += 10) {
                await new Promise(resolve => setTimeout(resolve, 100));
                progressBar.style.width = `${i}%`;
            }
            
            // Exécuter la tâche
            const result = await simulateAsyncTask('Tâche unique', 1500);
            
            statusBox.innerHTML = `<p>✓ Tâche terminée: ${result}</p>`;
            addLogMessage(`Tâche terminée: ${result}`, 'success');
        } catch (error) {
            statusBox.innerHTML = `<p>✗ Erreur: ${error.message}</p>`;
            addLogMessage(`Erreur: ${error.message}`, 'error');
        }
    });
    
    // Tâches parallèles
    startParallelBtn.addEventListener('click', async () => {
        try {
            statusBox.innerHTML = '<p>Exécution de tâches en parallèle...</p>';
            progressBar.style.width = '0%';
            addLogMessage('Début de tâches parallèles', 'info');
            
            // Lancer plusieurs tâches en parallèle
            const task1 = simulateAsyncTask('Tâche 1', 2000);
            const task2 = simulateAsyncTask('Tâche 2', 1500);
            const task3 = simulateAsyncTask('Tâche 3', 1000);
            
            // Mettre à jour la barre de progression
            const progressInterval = setInterval(() => {
                const currentWidth = parseInt(progressBar.style.width) || 0;
                if (currentWidth < 90) {
                    progressBar.style.width = `${currentWidth + 10}%`;
                }
            }, 200);
            
            // Attendre que toutes les tâches se terminent
            const results = await Promise.all([task1, task2, task3]);
            
            clearInterval(progressInterval);
            progressBar.style.width = '100%';
            
            statusBox.innerHTML = `<p>✓ Toutes les tâches parallèles terminées!</p>`;
            addLogMessage(`Tâches terminées: ${results.length} succès`, 'success');
        } catch (error) {
            statusBox.innerHTML = `<p>✗ Erreur dans les tâches parallèles: ${error.message}</p>`;
            addLogMessage(`Erreur: ${error.message}`, 'error');
        }
    });
    
    // Séquence de tâches
    startSequenceBtn.addEventListener('click', async () => {
        try {
            statusBox.innerHTML = '<p>Exécution de tâches en séquence...</p>';
            progressBar.style.width = '0%';
            addLogMessage('Début de tâches séquentielles', 'info');
            
            // Exécuter les tâches en séquence
            const results = [];
            
            for (let i = 1; i <= 3; i++) {
                const taskName = `Tâche séquentielle ${i}`;
                addLogMessage(`Début de ${taskName}`, 'info');
                
                const result = await simulateAsyncTask(taskName, 1000);
                results.push(result);
                
                // Mettre à jour la progression
                progressBar.style.width = `${(i / 3) * 100}%`;
                
                addLogMessage(`${taskName} terminée`, 'success');
            }
            
            statusBox.innerHTML = `<p>✓ Toutes les tâches séquentielles terminées!</p>`;
            addLogMessage(`Séquence terminée: ${results.length} tâches`, 'success');
        } catch (error) {
            statusBox.innerHTML = `<p>✗ Erreur dans la séquence: ${error.message}</p>`;
            addLogMessage(`Erreur: ${error.message}`, 'error');
        }
    });
    
    // Réinitialiser
    resetAsyncBtn.addEventListener('click', () => {
        statusBox.innerHTML = '<p>En attente d\'opérations...</p>';
        progressBar.style.width = '0%';
        logElement.innerHTML = '';
        addLogMessage('Zone asynchrone réinitialisée', 'info');
    });
}

// ============================================
// 6. FETCH API
// ============================================

/**
 * Zone interactive pour Fetch API
 */
function setupFetchInteractive() {
    const apiSelect = document.getElementById('api-select');
    const fetchDataBtn = document.getElementById('fetch-data');
    const clearFetchBtn = document.getElementById('clear-fetch');
    const fetchStatus = document.getElementById('fetch-status');
    const fetchResults = document.getElementById('fetch-results');
    
    // Définir les endpoints des APIs
    const apiEndpoints = {
        jsonplaceholder: 'https://jsonplaceholder.typicode.com/posts?_limit=5',
        dog: 'https://dog.ceo/api/breeds/image/random/3',
        countries: 'https://restcountries.com/v3.1/all?fields=name,capital,population,flags&_limit=5'
    };
    
    // Fonction pour formater les données selon l'API
    const formatData = (data, apiType) => {
        let html = '';
        
        switch (apiType) {
            case 'jsonplaceholder':
                data.forEach(post => {
                    html += `
                        <div class="api-result">
                            <h4>${post.title}</h4>
                            <p>${post.body.substring(0, 100)}...</p>
                            <small>ID: ${post.id}, User ID: ${post.userId}</small>
                        </div>
                    `;
                });
                break;
                
            case 'dog':
                data.message.forEach(imageUrl => {
                    html += `
                        <div class="api-result">
                            <img src="${imageUrl}" alt="Chien" style="max-width: 100%; border-radius: 5px;">
                            <p>Image de chien aléatoire</p>
                        </div>
                    `;
                });
                break;
                
            case 'countries':
                data.forEach(country => {
                    html += `
                        <div class="api-result">
                            <h4>${country.name.common}</h4>
                            <p>Capital: ${country.capital ? country.capital[0] : 'N/A'}</p>
                            <p>Population: ${country.population.toLocaleString()}</p>
                            <img src="${country.flags.png}" alt="${country.name.common}" style="height: 30px; border-radius: 3px;">
                        </div>
                    `;
                });
                break;
        }
        
        return html;
    };
    
    // Récupérer les données
    fetchDataBtn.addEventListener('click', async () => {
        const selectedApi = apiSelect.value;
        const endpoint = apiEndpoints[selectedApi];
        
        try {
            fetchStatus.innerHTML = '<p>Récupération des données en cours...</p>';
            fetchResults.innerHTML = '<p>Chargement...</p>';
            
            console.log(`Requête vers: ${endpoint}`);
            
            // Effectuer la requête Fetch
            const response = await fetch(endpoint);
            
            // Vérifier si la réponse est OK
            if (!response.ok) {
                throw new Error(`Erreur HTTP: ${response.status}`);
            }
            
            // Convertir la réponse en JSON
            const data = await response.json();
            
            // Afficher les données
            fetchStatus.innerHTML = `<p>✓ Données récupérées avec succès (${selectedApi})</p>`;
            fetchResults.innerHTML = formatData(data, selectedApi);
            
            console.log(`Données reçues:`, data);
            
        } catch (error) {
            console.error('Erreur de récupération:', error);
            fetchStatus.innerHTML = `<p>✗ Erreur: ${error.message}</p>`;
            fetchResults.innerHTML = `<p>Impossible de récupérer les données. Vérifiez votre connexion Internet.</p>`;
        }
    });
    
    // Effacer les résultats
    clearFetchBtn.addEventListener('click', () => {
        fetchStatus.innerHTML = '<p>Prêt à faire une requête...</p>';
        fetchResults.innerHTML = '';
    });
}

// ============================================
// 7. EXERCICES INTERACTIFS
// ============================================

/**
 * Configurer les exercices interactifs
 */
function setupExercises() {
    // Exercice 1: Calculatrice
    const calculateBtn = document.getElementById('calculate');
    const calcResult = document.getElementById('calc-result');
    
    calculateBtn.addEventListener('click', () => {
        const num1 = parseFloat(document.getElementById('num1').value);
        const num2 = parseFloat(document.getElementById('num2').value);
        const operator = document.getElementById('operator').value;
        
        let result;
        
        switch (operator) {
            case '+': result = num1 + num2; break;
            case '-': result = num1 - num2; break;
            case '*': result = num1 * num2; break;
            case '/': 
                result = num2 !== 0 ? num1 / num2 : 'Erreur: division par zéro';
                break;
            default: result = 'Opérateur invalide';
        }
        
        calcResult.textContent = `Résultat: ${result}`;
        console.log(`Calcul: ${num1} ${operator} ${num2} = ${result}`);
    });
    
    // Exercice 2: Liste de tâches
    const todoInput = document.getElementById('todo-input');
    const addTodoBtn = document.getElementById('add-todo');
    const todoList = document.getElementById('todo-list');
    const todoCount = document.getElementById('todo-count');
    const clearCompletedBtn = document.getElementById('clear-completed');
    
    // Mettre à jour le compteur de tâches
    const updateTodoCount = () => {
        const total = todoList.children.length;
        const completed = document.querySelectorAll('.todo-item.completed').length;
        todoCount.textContent = `${completed}/${total} tâches terminées`;
    };
    
    // Ajouter une tâche
    addTodoBtn.addEventListener('click', () => {
        const text = todoInput.value.trim();
        
        if (text) {
            // Créer un nouvel élément de liste
            const li = document.createElement('li');
            li.className = 'todo-item';
            
            li.innerHTML = `
                <span class="todo-text">${text}</span>
                <button class="delete-todo">×</button>
            `;
            
            // Ajouter un événement pour marquer comme terminé
            li.querySelector('.todo-text').addEventListener('click', function() {
                this.parentElement.classList.toggle('completed');
                updateTodoCount();
            });
            
            // Ajouter un événement pour supprimer
            li.querySelector('.delete-todo').addEventListener('click', function() {
                this.parentElement.remove();
                updateTodoCount();
            });
            
            // Ajouter à la liste
            todoList.appendChild(li);
            
            // Réinitialiser l'input
            todoInput.value = '';
            
            // Mettre à jour le compteur
            updateTodoCount();
            
            console.log(`Tâche ajoutée: "${text}"`);
        }
    });
    
    // Ajouter également avec la touche Entrée
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodoBtn.click();
        }
    });
    
    // Écouteurs pour les tâches existantes
    document.querySelectorAll('.todo-item').forEach(item => {
        item.querySelector('.todo-text').addEventListener('click', function() {
            this.parentElement.classList.toggle('completed');
            updateTodoCount();
        });
        
        item.querySelector('.delete-todo').addEventListener('click', function() {
            this.parentElement.remove();
            updateTodoCount();
        });
    });
    
    // Effacer les tâches terminées
    clearCompletedBtn.addEventListener('click', () => {
        const completedItems = document.querySelectorAll('.todo-item.completed');
        completedItems.forEach(item => item.remove());
        updateTodoCount();
        console.log(`${completedItems.length} tâches terminées supprimées`);
    });
    
    // Initialiser le compteur
    updateTodoCount();
    
    // Exercice 3: Générateur de couleur
    const colorDisplay = document.getElementById('color-display');
    const rgbValue = document.getElementById('rgb-value');
    const hexValue = document.getElementById('hex-value');
    const generateColorBtn = document.getElementById('generate-color');
    const copyHexBtn = document.getElementById('copy-hex');
    
    // Fonction pour générer une couleur aléatoire
    const generateRandomColor = () => {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        
        return {
            rgb: `rgb(${r}, ${g}, ${b})`,
            hex: `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
        };
    };
    
    // Générer une couleur
    generateColorBtn.addEventListener('click', () => {
        const color = generateRandomColor();
        
        colorDisplay.style.backgroundColor = color.rgb;
        rgbValue.textContent = color.rgb;
        hexValue.textContent = color.hex.toUpperCase();
        
        console.log(`Couleur générée: ${color.hex}`);
    });
    
    // Copier la valeur HEX
    copyHexBtn.addEventListener('click', () => {
        const hex = hexValue.textContent;
        navigator.clipboard.writeText(hex)
            .then(() => {
                // Afficher un message temporaire
                const originalText = copyHexBtn.textContent;
                copyHexBtn.textContent = '✓ Copié!';
                setTimeout(() => {
                    copyHexBtn.textContent = originalText;
                }, 2000);
                
                console.log(`HEX copié: ${hex}`);
            })
            .catch(err => {
                console.error('Erreur de copie:', err);
            });
    });
    
    // Exercice 4: Quiz JavaScript
    const quizQuestion = document.getElementById('quiz-question');
    const quizAnswers = document.getElementById('quiz-answers');
    const quizResult = document.getElementById('quiz-result');
    const nextQuestionBtn = document.getElementById('next-question');
    
    // Questions du quiz
    const quizQuestions = [
        {
            question: 'Quelle méthode utilise-t-on pour convertir une chaîne JSON en objet JavaScript?',
            answers: ['JSON.parse()', 'JSON.stringify()', 'JSON.convert()', 'JSON.decode()'],
            correct: 0
        },
        {
            question: 'Quel mot-clé permet de déclarer une variable avec une portée de bloc?',
            answers: ['var', 'let', 'const', 'block'],
            correct: 1
        },
        {
            question: 'Quel est le résultat de: console.log(typeof [])?',
            answers: ['array', 'object', 'undefined', 'null'],
            correct: 1
        },
        {
            question: 'Quelle méthode transforme un tableau en chaîne de caractères?',
            answers: ['toString()', 'join()', 'stringify()', 'concat()'],
            correct: 1
        }
    ];
    
    let currentQuestionIndex = 0;
    let score = 0;
    
    // Afficher une question
    const displayQuestion = (index) => {
        const question = quizQuestions[index];
        
        quizQuestion.textContent = question.question;
        quizAnswers.innerHTML = '';
        
        question.answers.forEach((answer, i) => {
            const button = document.createElement('button');
            button.className = 'answer-btn';
            button.textContent = answer;
            button.setAttribute('data-correct', i === question.correct);
            
            button.addEventListener('click', () => {
                // Désactiver tous les boutons
                document.querySelectorAll('.answer-btn').forEach(btn => {
                    btn.disabled = true;
                });
                
                // Vérifier la réponse
                if (i === question.correct) {
                    button.classList.add('correct');
                    quizResult.textContent = '✓ Correct!';
                    quizResult.style.color = '#4cc9f0';
                    score++;
                } else {
                    button.classList.add('incorrect');
                    // Afficher la bonne réponse
                    document.querySelector(`.answer-btn[data-correct="true"]`).classList.add('correct');
                    quizResult.textContent = '✗ Incorrect!';
                    quizResult.style.color = '#e63946';
                }
                
                console.log(`Question ${index + 1}: ${i === question.correct ? 'Correct' : 'Incorrect'}`);
            });
            
            quizAnswers.appendChild(button);
        });
        
        quizResult.textContent = '';
        nextQuestionBtn.textContent = index < quizQuestions.length - 1 ? 'Question suivante' : 'Voir le score';
    };
    
    // Question suivante
    nextQuestionBtn.addEventListener('click', () => {
        if (currentQuestionIndex < quizQuestions.length - 1) {
            currentQuestionIndex++;
            displayQuestion(currentQuestionIndex);
        } else {
            // Afficher le score final
            quizQuestion.textContent = 'Quiz terminé!';
            quizAnswers.innerHTML = '';
            quizResult.textContent = `Score: ${score}/${quizQuestions.length} (${Math.round(score/quizQuestions.length*100)}%)`;
            nextQuestionBtn.textContent = 'Recommencer';
            
            console.log(`Quiz terminé. Score: ${score}/${quizQuestions.length}`);
            
            // Réinitialiser pour recommencer
            nextQuestionBtn.addEventListener('click', () => {
                currentQuestionIndex = 0;
                score = 0;
                displayQuestion(currentQuestionIndex);
            }, { once: true });
        }
    });
    
    // Initialiser le quiz
    displayQuestion(currentQuestionIndex);
}

// ============================================
// 8. FONCTION D'INITIALISATION PRINCIPALE
// ============================================

/**
 * Initialiser l'application complète
 */
function initApp() {
    console.log('=== Initialisation de JS Master ===');
    
    // 1. Démontrer les concepts ES6
    console.group('Concepts ES6+');
    const es6Demo = demonstrateES6();
    const destructuringDemo = demonstrateDestructuring();
    const classesDemo = demonstrateClasses();
    console.groupEnd();
    
    // 2. Configurer la navigation
    setupNavigation();
    
    // 3. Configurer les zones interactives
    setupDOMInteractive();
    setupAsyncInteractive();
    setupFetchInteractive();
    
    // 4. Configurer les exercices
    setupExercises();
    
    // 5. Mettre à jour l'année dans le footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // 6. Afficher un message de bienvenue dans la console
    console.log(`
    ██╗███████╗███╗   ███╗ █████╗ ███████╗████████╗███████╗██████╗ 
    ██║██╔════╝████╗ ████║██╔══██╗██╔════╝╚══██╔══╝██╔════╝██╔══██╗
    ██║███████╗██╔████╔██║███████║███████╗   ██║   █████╗  ██████╔╝
    ██║╚════██║██║╚██╔╝██║██╔══██║╚════██║   ██║   ██╔══╝  ██╔══██╗
    ██║███████║██║ ╚═╝ ██║██║  ██║███████║   ██║   ███████╗██║  ██║
    ╚═╝╚══════╝╚═╝     ╚═╝╚═╝  ╚═╝╚══════╝   ╚═╝   ╚══════╝╚═╝  ╚═╝
    
    Application initialisée avec succès!
    Concepts disponibles: ES6+, DOM, Async/Await, Fetch API
    Utilisez la navigation pour explorer les différentes sections.
    `);
    
    // Retourner les démonstrations pour exploration dans la console
    return {
        es6: es6Demo,
        destructuring: destructuringDemo,
        classes: classesDemo
    };
}

// Exporter les fonctions pour utilisation dans la console du navigateur
window.JSMaster = {
    initApp,
    demonstrateES6,
    demonstrateDestructuring,
    demonstrateClasses,
    simulateAsyncTask
};