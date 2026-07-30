import { styled } from '@linaria/react';
import { theme } from '@/styles';

/**
 * Linaria example covering the patterns this template relies on:
 * - CSS logical properties for RTL (preferred)
 * - `[dir='rtl'] &` overrides for what logical properties cannot express
 */
export const Section = styled.section`
  margin-inline: auto;
  margin-block: ${theme.space(6)};
  padding-inline: ${theme.space(4)};
  max-width: 1400px;
  color: ${theme.color.text};

  /* RTL fallback for things logical properties do not cover. */
  [dir='rtl'] & .badge {
    transform: scaleX(-1);
  }

  @media ${theme.breakpoint.mobile} {
    margin-block: ${theme.space(3)};
    padding-inline: ${theme.space(3)};
  }
`;

export const Title = styled.h1`
  font-size: 24px;
  font-weight: 600;
  margin-block-end: ${theme.space(3)};

  @media ${theme.breakpoint.mobile} {
    font-size: 18px;
  }
`;

export const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${theme.space(4)};

  &[data-has-detail='true'] {
    grid-template-columns: 1fr 1fr;
  }

  @media ${theme.breakpoint.mobile} {
    grid-template-columns: 1fr !important;
  }
`;

export const List = styled.ul`
  display: grid;
  gap: ${theme.space(2)};
  list-style: none;
`;

export const Item = styled.li`
  border: 1px solid ${theme.color.border};
  border-radius: ${theme.radius.md};
  padding: ${theme.space(3)};
  background: ${theme.color.surface};
  cursor: pointer;

  &:hover {
    border-color: ${theme.color.accent};
  }

  &[data-active='true'] {
    border-color: ${theme.color.accent};
    background: ${theme.color.surfaceAlt};
  }
`;

export const Detail = styled.article`
  border: 1px solid ${theme.color.border};
  border-radius: ${theme.radius.md};
  padding: ${theme.space(4)};
  background: ${theme.color.surface};
  align-self: start;
`;

export const DetailTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  margin-block-end: ${theme.space(2)};
`;

export const DetailBody = styled.p`
  color: ${theme.color.textMuted};
  line-height: 1.6;
  margin-block-end: ${theme.space(3)};
`;

export const CloseButton = styled.button`
  padding: ${theme.space(1)} ${theme.space(3)};
  border: 1px solid ${theme.color.border};
  border-radius: ${theme.radius.sm};
  background: transparent;
  cursor: pointer;
  color: ${theme.color.text};

  &:hover {
    background: ${theme.color.surfaceAlt};
  }
`;
