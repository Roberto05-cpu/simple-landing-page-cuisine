document.querySelectorAll('.buttonAffiche').forEach(button => {
    button.addEventListener('click', function() {
        const card = this.closest('.carte')
        const modalBody = document.querySelector('.modal-body')
        modalBody.innerHTML= ''
        modalBody.appendChild(card.cloneNode(true))

        document.getElementById('prodModal').style.display = 'flex'
        document.body.classList.add('modal-open')
    })

    document.querySelector('.close-btn').addEventListener('click', (e) => {
        document.getElementById('prodModal').style.display = 'none'
        document.body.classList.remove('modal-open')
    })
})



