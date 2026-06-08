document.addEventListener('DOMContentLoaded', function() {

    initializeTabs();
    initializeFaq();
    initializeHeader();
    initializeSmoothScroll();

});

function initializeTabs() {

    const buttons =
        document.querySelectorAll('[data-tab-button]');

    buttons.forEach(button => {

        button.addEventListener('click', function() {

            const targetTab =
                button.dataset.tabButton;

            hideAllTabs();
            removeActiveButtons();

            const tab =
                document.querySelector(
                    `[data-tab-id="${targetTab}"]`
                );

            if (tab) {
                tab.classList.add(
                    'tabs__content--is-active'
                );
            }

            button.classList.add(
                'tabs__buttons__button--is-active'
            );
        });

    });

}

function hideAllTabs() {

    const tabs =
        document.querySelectorAll('[data-tab-id]');

    tabs.forEach(tab => {

        tab.classList.remove(
            'tabs__content--is-active'
        );

    });

}

function removeActiveButtons() {

    const buttons =
        document.querySelectorAll('[data-tab-button]');

    buttons.forEach(button => {

        button.classList.remove(
            'tabs__buttons__button--is-active'
        );

    });

}

function initializeFaq() {

    const questions =
        document.querySelectorAll(
            '[data-faq-question]'
        );

    questions.forEach(question => {

        question.addEventListener(
            'click',
            openOrCloseAnswer
        );

    });

}

function openOrCloseAnswer(event) {

    const question =
        event.target;

    const answer =
        question.nextElementSibling;

    const answers =
        document.querySelectorAll(
            '.faq__questions__answer'
        );

    answers.forEach(item => {

        if (item !== answer) {

            item.style.display = 'none';

        }

    });

    if (
        answer.style.display === 'block'
    ) {

        answer.style.display = 'none';

    } else {

        answer.style.display = 'block';

    }

}

function initializeHeader() {

    const heroSection =
        document.querySelector('.hero');

    const header =
        document.querySelector('.header');

    window.addEventListener('scroll', function() {

        const heroHeight =
            heroSection.clientHeight;

        if (
            window.scrollY >
            heroHeight - 100
        ) {

            header.classList.add(
                'header--is-visible'
            );

        } else {

            header.classList.remove(
                'header--is-visible'
            );

        }

    });

}

function initializeSmoothScroll() {

    const links =
        document.querySelectorAll(
            '.header a'
        );

    links.forEach(link => {

        link.addEventListener(
            'click',
            function(event) {

                event.preventDefault();

                const target =
                    document.querySelector(
                        this.getAttribute('href')
                    );

                if (target) {

                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });

                }

            }
        );

    });

}