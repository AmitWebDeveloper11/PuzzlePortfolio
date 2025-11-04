
        let puzzleState = [1, 2, 3, 0]; // 0 represents empty space
        const solvedState = [1, 2, 3, 0];
        let moves = 0;
        let timeElapsed = 0;
        let timerInterval = null;

        function initializePuzzle() {
            const grid = document.getElementById('puzzleGrid');
            grid.innerHTML = '';
            
            puzzleState.forEach((value, index) => {
                const tile = document.createElement('div');
                tile.className = value === 0 ? 'puzzle-tile empty' : 'puzzle-tile';
                tile.textContent = value === 0 ? '' : value;
                tile.onclick = () => moveTile(index);
                grid.appendChild(tile);
            });

            updateStats();
        }

        function moveTile(index) {
            const emptyIndex = puzzleState.indexOf(0);
            const row = Math.floor(index / 2);
            const col = index % 2;
            const emptyRow = Math.floor(emptyIndex / 2);
            const emptyCol = emptyIndex % 2;
            
            const isAdjacent = 
                (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
                (Math.abs(col - emptyCol) === 1 && row === emptyRow);
            
            if (isAdjacent) {
                moves++;
                [puzzleState[index], puzzleState[emptyIndex]] = [puzzleState[emptyIndex], puzzleState[index]];
                initializePuzzle();
                const tiles = document.querySelectorAll('.puzzle-tile');
                tiles[index].classList.add('celebrating');
                const tile = tiles[index];
                const tileSize = tile.offsetWidth;
                const trail = document.createElement('div');
                trail.style.cssText = `
                    position: absolute;
                    top: ${tile.offsetTop}px;
                    left: ${tile.offsetLeft}px;
                    width: ${tileSize}px;
                    height: ${tileSize}px;
                    pointer-events: none;
                    z-index: 10;
                `;
                document.getElementById('puzzleGrid').appendChild(trail);
                for (let i = 0; i < 8; i++) {
                    const particle = document.createElement('div');
                    particle.style.cssText = `
                        position: absolute;
                        width: 3px;
                        height: 3px;
                        background: ${['#00f0ff', '#ff00a0'][Math.floor(Math.random() * 2)]};
                        border-radius: 50%;
                        left: ${Math.random() * tileSize}px;
                        top: ${Math.random() * tileSize}px;
                        animation: tileParticle 0.7s ease forwards;
                    `;
                    trail.appendChild(particle);
                }
                setTimeout(() => {
                    tiles[index].classList.remove('celebrating');
                    trail.remove();
                }, 700);
            }
        }

        function shufflePuzzle() {
            moves = 0;
            timeElapsed = 0;
            if (timerInterval) clearInterval(timerInterval);
            timerInterval = setInterval(updateTimer, 1000);

            for (let i = puzzleState.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [puzzleState[i], puzzleState[j]] = [puzzleState[j], puzzleState[i]];
            }
            while (!isSolvable(puzzleState) || puzzleState.join() === solvedState.join()) {
                for (let i = puzzleState.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [puzzleState[i], puzzleState[j]] = [puzzleState[j], puzzleState[i]];
                }
            }
            initializePuzzle();
        }

        function isSolvable(state) {
            let inversions = 0;
            for (let i = 0; i < state.length - 1; i++) {
                for (let j = i + 1; j < state.length; j++) {
                    if (state[i] !== 0 && state[j] !== 0 && state[i] > state[j]) {
                        inversions++;
                    }
                }
            }
            return inversions % 2 === 0;
        }

        function updateTimer() {
            timeElapsed++;
            const minutes = Math.floor(timeElapsed / 60).toString().padStart(2, '0');
            const seconds = (timeElapsed % 60).toString().padStart(2, '0');
            document.getElementById('timer').textContent = `Time: ${minutes}:${seconds}`;
        }

        function updateStats() {
            document.getElementById('moveCounter').textContent = `Moves: ${moves}`;
        }

        function checkSolution() {
            const isSolved = puzzleState.every((value, index) => value === solvedState[index]);
            
            if (isSolved) {
                if (timerInterval) clearInterval(timerInterval);
                showPortfolio();
            } else {
                alert(`Not solved yet! You've made ${moves} moves in ${Math.floor(timeElapsed / 60)}:${(timeElapsed % 60).toString().padStart(2, '0')}. Keep going!`);
            }
        }

        function showPortfolio() {
            const puzzleContainer = document.getElementById('puzzleContainer');
            const portfolio = document.getElementById('portfolio');
            
            // Store puzzle solved state and timestamp in localStorage
            localStorage.setItem('puzzleSolved', 'true');
            localStorage.setItem('puzzleSolvedTime', Date.now());

            // Set timer to reset puzzle after 10 minutes (600,000 ms)
            setTimeout(() => {
                localStorage.removeItem('puzzleSolved');
                localStorage.removeItem('puzzleSolvedTime');
                window.location.reload();
            }, 600000);

            puzzleContainer.classList.add('hidden');
            portfolio.style.display = 'block';
            setTimeout(() => {
                portfolio.classList.add('visible');
                document.body.style.background = '#0a0a0a';
                window.scrollTo({ top: 0, behavior: 'smooth' });
                
                const celebration = document.createElement('div');
                celebration.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    pointer-events: none;
                    z-index: 1000;
                `;
                document.body.appendChild(celebration);

                for (let i = 0; i < 80; i++) {
                    const particle = document.createElement('div');
                    particle.style.cssText = `
                        position: absolute;
                        width: ${Math.random() * 6 + 3}px;
                        height: ${Math.random() * 6 + 3}px;
                        background: ${['#00f0ff', '#ff00a0', '#ffffff'][Math.floor(Math.random() * 3)]};
                        border-radius: ${Math.random() > 0.5 ? '50%' : '0%'};
                        left: ${Math.random() * 100}%;
                        top: ${Math.random() * 100}%;
                        animation: tileParticle 1.2s ease forwards;
                        animation-delay: ${Math.random() * 0.4}s;
                    `;
                    celebration.appendChild(particle);
                }

                const style = document.createElement('style');
                style.textContent = `
                    @keyframes tileParticle {
                        0% { transform: scale(1) translateY(0); opacity: 1; }
                        50% { transform: scale(1.2) translateY(-15px); opacity: 0.7; }
                        100% { transform: scale(0) translateY(-30px); opacity: 0; }
                    }
                `;
                document.head.appendChild(style);

                setTimeout(() => {
                    alert(`🎉 Congratulations! You solved the puzzle in ${moves} moves and ${Math.floor(timeElapsed / 60)}:${(timeElapsed % 60).toString().padStart(2, '0')}! Welcome to my portfolio.`);
                    celebration.remove();
                }, 1200);
            }, 100);
        }

        // Hamburger menu toggle with particle effect
        document.querySelector('.hamburger').addEventListener('click', () => {
            const navLinks = document.querySelector('.nav-links');
            navLinks.classList.toggle('active');
            
            if (navLinks.classList.contains('active')) {
                const navRect = navLinks.getBoundingClientRect();
                const particleContainer = document.createElement('div');
                particleContainer.style.cssText = `
                    position: absolute;
                    top: ${navRect.top}px;
                    left: ${navRect.left}px;
                    width: ${navRect.width}px;
                    height: ${navRect.height}px;
                    pointer-events: none;
                    z-index: 1001;
                `;
                document.body.appendChild(particleContainer);

                for (let i = 0; i < 15; i++) {
                    const particle = document.createElement('div');
                    particle.style.cssText = `
                        position: absolute;
                        width: 3px;
                        height: 3px;
                        background: ${['#00f0ff', '#ff00a0'][Math.floor(Math.random() * 2)]};
                        border-radius: 50%;
                        left: ${Math.random() * navRect.width}px;
                        top: ${Math.random() * navRect.height}px;
                        animation: tileParticle 0.8s ease forwards;
                        animation-delay: ${Math.random() * 0.3}s;
                    `;
                    particleContainer.appendChild(particle);
                }

                setTimeout(() => {
                    particleContainer.remove();
                }, 800);
            }
        });

        // Project card hover particle effect
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest('.project-card')) {
                const card = e.target.closest('.project-card');
                const cardRect = card.getBoundingClientRect();
                const particleContainer = document.createElement('div');
                particleContainer.style.cssText = `
                    position: absolute;
                    top: ${cardRect.top + window.scrollY}px;
                    left: ${cardRect.left + window.scrollX}px;
                    width: ${cardRect.width}px;
                    height: ${cardRect.height}px;
                    pointer-events: none;
                    z-index: 10;
                `;
                document.body.appendChild(particleContainer);

                for (let i = 0; i < 10; i++) {
                    const particle = document.createElement('div');
                    particle.style.cssText = `
                        position: absolute;
                        width: 3px;
                        height: 3px;
                        background: ${['#00f0ff', '#ff00a0'][Math.floor(Math.random() * 2)]};
                        border-radius: 50%;
                        left: ${Math.random() * cardRect.width}px;
                        top: ${Math.random() * cardRect.height}px;
                        animation: tileParticle 0.7s ease forwards;
                        animation-delay: ${Math.random() * 0.2}s;
                    `;
                    particleContainer.appendChild(particle);
                }

                setTimeout(() => {
                    particleContainer.remove();
                }, 700);
            }
        });

        document.querySelector('.contact-form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! I\'ll get back to you soon.');
            this.reset();
        });

        window.onload = function() {
            const puzzleSolved = localStorage.getItem('puzzleSolved');
            const solvedTime = localStorage.getItem('puzzleSolvedTime');
            const currentTime = Date.now();
            const tenMinutes = 600000; // 10 minutes in milliseconds

            if (puzzleSolved === 'true' && solvedTime && (currentTime - solvedTime < tenMinutes)) {
                // Show portfolio if puzzle was solved within the last 10 minutes
                const puzzleContainer = document.getElementById('puzzleContainer');
                const portfolio = document.getElementById('portfolio');
                puzzleContainer.classList.add('hidden');
                portfolio.style.display = 'block';
                portfolio.classList.add('visible');
                document.body.style.background = '#0a0a0a';
                
                // Set timer for remaining time until 10 minutes
                const timeRemaining = tenMinutes - (currentTime - solvedTime);
                setTimeout(() => {
                    localStorage.removeItem('puzzleSolved');
                    localStorage.removeItem('puzzleSolvedTime');
                    window.location.reload();
                }, timeRemaining);
            } else {
                // Clear localStorage and show puzzle
                localStorage.removeItem('puzzleSolved');
                localStorage.removeItem('puzzleSolvedTime');
                shufflePuzzle();
            }
        };
