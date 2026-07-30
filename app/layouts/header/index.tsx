import { styled } from '@linaria/react';
import { theme } from '@/styles';
import type { HeaderData } from './loader';

const Bar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-inline: ${theme.space(6)};
  padding-block: ${theme.space(3)};
  border-block-end: 1px solid ${theme.color.border};
  background: ${theme.color.surface};
`;

const AppName = styled.span`
  font-weight: 600;
  font-size: 18px;
  color: ${theme.color.text};
`;

const Nav = styled.nav`
  display: flex;
  gap: ${theme.space(4)};
`;

const NavLink = styled.a`
  color: ${theme.color.text};
  text-decoration: none;

  &:hover {
    color: ${theme.color.accent};
  }
`;

export function Header({ data }: { data: HeaderData | null }) {
  if (!data) return null;
  return (
    <Bar>
      <AppName>{data.appName}</AppName>
      <Nav>
        {data.navLinks.map((link) => (
          <NavLink key={link.href} href={link.href}>
            {link.label}
          </NavLink>
        ))}
      </Nav>
    </Bar>
  );
}
