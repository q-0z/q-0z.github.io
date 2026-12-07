(() => {
    const board = document.getElementById('circuit-board');
    const status = document.getElementById('circuit-status');
    const reset = document.getElementById('circuit-reset');
    // Each layout starts from a lit board with these switches flipped.
    const layouts = [[0, 4, 7], [2, 3, 5, 8], [0, 1, 5, 6, 8]];
    const lights = Array(9).fill(true);
    let level = 0;
    let moves = 0;

    function flip(index) {
        lights.forEach((lit, other) => {
            const rows = Math.abs(Math.floor(index / 3) - Math.floor(other / 3));
            const columns = Math.abs(index % 3 - other % 3);
            if (rows + columns <= 1) lights[other] = !lit;
        });
    }

    function render() {
        const solved = lights.every(Boolean);
        Array.from(board.children).forEach((node, index) => {
            node.setAttribute('aria-pressed', String(lights[index]));
            node.setAttribute('aria-disabled', String(solved));
        });
        status.textContent = (solved ? 'Circuit online' : 'Circuit ' + (level + 1)) +
            ' · ' + moves + (moves === 1 ? ' move' : ' moves');
        reset.textContent = solved ? 'Next circuit' : 'Restart';
    }

    function start() {
        lights.fill(true);
        layouts[level].forEach(flip);
        moves = 0;
        render();
    }

    lights.forEach((_, index) => {
        const node = document.createElement('button');
        node.type = 'button';
        node.setAttribute('aria-label', 'Node ' + (index + 1));
        node.addEventListener('click', () => {
            if (lights.every(Boolean)) return;
            flip(index);
            moves++;
            render();
        });
        board.appendChild(node);
    });
    reset.addEventListener('click', () => {
        if (lights.every(Boolean)) level = (level + 1) % layouts.length;
        start();
        board.firstElementChild.focus();
    });
    start();
})();
