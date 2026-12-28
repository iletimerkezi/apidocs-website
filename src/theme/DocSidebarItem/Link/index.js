import React from 'react';
import clsx from 'clsx';
import {ThemeClassNames} from '@docusaurus/theme-common';
// import {isActiveSidebarItem} from '@docusaurus/theme-common/internal';
import Link from '@docusaurus/Link';
import isInternalUrl from '@docusaurus/isInternalUrl';
import IconExternalLink from '@theme/Icon/ExternalLink';
import styles from './styles.module.css';

// GET ile çağrılan sayfalar; diğer uç sayfaları menüde POST etiketi alır.
const getList = [
	'/sms/gonder/get',
	'/en/sms/gonder/get'
]

const isGet = (href) => getList.includes(href.replace(/\/+$/, ''));

function isActiveSidebarItem(item, activePath) {

  if (item.type === 'link') {
    return activePath.startsWith(item.href);
  }

  return item.children.some((child) => isActiveSidebarItem(child, activePath));
}

export default function DocSidebarItemLink({
  item,
  onItemClick,
  activePath,
  level,
  index,
  ...props
}) {
  const {href, label, className, autoAddBaseUrl} = item;
  const isActive = isActiveSidebarItem(item, activePath);
  const isInternalLink = isInternalUrl(href);
  return (
    <li
      className={clsx(
        ThemeClassNames.docs.docSidebarItemLink,
        ThemeClassNames.docs.docSidebarItemLinkLevel(level),
        'menu__list-item',
        className,
      )}
      key={label}>
      <Link
        className={clsx(
          'menu__link',
          !isInternalLink && styles.menuExternalLink,
          {
            'menu__link--active': isActive,
          },
        )}
        autoAddBaseUrl={autoAddBaseUrl}
        aria-current={isActive ? 'page' : undefined}
        to={href}
        {...(isInternalLink && {
          onClick: onItemClick ? () => onItemClick(item) : undefined,
        })}
        {...props}>
        {label}
        {level === 3 ? (
					isGet(href) ?
						<span className="menu-get">GET</span> : <span className="menu-post">POST</span>
        ) : null}
        {!isInternalLink && <IconExternalLink />}
      </Link>
    </li>
  );
}
