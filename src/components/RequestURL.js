import React, { useState } from "react";
import {CopyToClipboard} from 'react-copy-to-clipboard';
import Translate from '@docusaurus/Translate';

export default function RequestURL({children, type, url}) {

	const [copy, setCopy] = useState(false);

	let badgeClass = type === 'POST' ?
		`request-badge badge badge--success` : `request-badge badge badge--info`;

  return (
    <div className="margin-bottom--md">
			<code className="request-container">
				<span className={badgeClass}>{type}</span>
				<span className="request-url">{url}</span>
				<CopyToClipboard 
					text={url}
					onCopy={() => setCopy(true)}>
					<button className="request-copy-button clean-btn button button--secondary button--sm">
						{copy ?
							<Translate id="requestUrl.copied">Kopyalandı</Translate> :
							<Translate id="requestUrl.copy">Kopyala</Translate>}
					</button>
				</CopyToClipboard>
			</code>
    </div>
  );
}