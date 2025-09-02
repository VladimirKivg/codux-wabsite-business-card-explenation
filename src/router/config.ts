/**цей config.ts можна в приципі повністю видалити але тоді всюди де ми використовуємо
* import { ROUTES } from '~/router/config'; і потім
* NavLink
                    to={ROUTES.about.to()}
                    * то там замість to={ROUTES.about.to()} просто прокладаємо шлях на пряму to={"/about"}
                    * тобто кладемо шлях на пряму до папки де наша сторінка, але вони всеодно всі в app/routers*/

/* тобто цей файл впринципі не обовязковий, можна обійтися без нього */

const HOME = '/';
const ABOUT = '/about';
const ERROR = '/error';

export const ROUTES = {
    home: { path: HOME, to: () => HOME },
    about: { path: ABOUT, to: () => ABOUT },
    error: {
        path: ERROR,
        to: (title: string, message?: string) => `${ERROR}?title=${title}&message=${message}`,
    },
};


