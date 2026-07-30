import { Outlet, useLoaderData } from 'react-router';
import { styled } from '@linaria/react';
import type { LoaderFunctionArgs } from 'react-router';
import { loadHeader } from './header/loader';
import { loadFooter } from './footer/loader';
import { Header } from './header';
import { Footer } from './footer';

export async function loader(args: LoaderFunctionArgs) {
  const [header, footer] = await Promise.all([loadHeader(args), loadFooter(args)]);
  return { header, footer };
}

const PageBody = styled.main`
  flex: 1;
`;

const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export default function Shell() {
  const { header, footer } = useLoaderData<typeof loader>();
  return (
    <Wrapper>
      <Header data={header} />
      <PageBody>
        <Outlet />
      </PageBody>
      <Footer data={footer} />
    </Wrapper>
  );
}
