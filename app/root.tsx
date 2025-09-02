import {
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration,
    isRouteErrorResponse,
    useRouteError,
} from '@remix-run/react';
import { ErrorComponent } from '~/components/error-component/error-component';
import { SiteWrapper } from '~/components/site-wrapper/site-wrapper';
import '~/styles/index.scss';

/**1 this start first*/
/*читання Layout першим прошито під капотом mix vite але тут є маленька особливість
* Layout має бути обовязково в app/root.tsx */

export function Layout({ children }: { children: React.ReactNode }) {

    return (
        <html lang="en">
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <Meta />
                <Links />
            </head>
            <body>
                {children}
                <ScrollRestoration />
                <Scripts />
            </body>
        </html>
    );
}

/*it runs second*/
/** все що default ми import без фігурних дужок*/
/*ми можемо називати цей компонент як завгодно
* до тих пір поки це export default function, в цьому файлі може бути тільки один
* export default і наш Layout сприймає цю едину дефолтну функцію як children*/
export default function ABpp() {
    // This will show in the server logs during SSR
    console.log("Root rendered on server");

    // This will only run in the browser after hydration
    if (typeof window !== "undefined") {
        console.log("Hydrated on client");
    }

    return (
        <SiteWrapper>
            <Outlet />
        </SiteWrapper>
    );
}


export function ErrorBoundary() {
    const error = useRouteError();
    const { title, message } = getErrorDetails(error);

    return (
        <SiteWrapper>
            <ErrorComponent title={title} message={message} />
        </SiteWrapper>
    );
}

function getErrorDetails(error: unknown) {
    let title: string;
    let message: string | undefined;

    if (isRouteErrorResponse(error)) {
        if (error.status === 404) {
            title = 'Page Not Found';
            message = "Looks like the page you're trying to visit doesn't exist";
        } else {
            title = `${error.status} - ${error.statusText}`;
            message = error.data?.message ?? '';
        }
    } else {
        title = 'Unknown error ocurred';
    }

    return { title, message };
}
