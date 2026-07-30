import { styled } from '@linaria/react';
import { theme } from '@/styles';
import type { FooterData } from './loader';

const Bar = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${theme.space(2)};
  padding-inline: ${theme.space(6)};
  padding-block: ${theme.space(4)};
  border-block-start: 1px solid ${theme.color.border};
  background: ${theme.color.surface};
  color: ${theme.color.textMuted};
  font-size: 14px;

  @media ${theme.breakpoint.mobile} {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const Links = styled.nav`
  display: flex;
  gap: ${theme.space(4)};
`;

const FooterLink = styled.a`
  color: ${theme.color.textMuted};
  text-decoration: none;

  &:hover {
    color: ${theme.color.text};
  }
`;

export function Footer({ data }: { data: FooterData | null }) {
  if (!data) return null;
  return (
    <Bar>
      <span>{data.copyright}</span>
      <Links>
        {data.links.map((link) => (
          <FooterLink key={link.href} href={link.href}>
            {link.label}
          </FooterLink>
        ))}
      </Links>
    </Bar>
  );
}
