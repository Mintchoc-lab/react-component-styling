/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

function Alert(props) {
  return (
    <div
      css={css`
        display: flex;
        align-items: center;
        gap: 16px;
        width: 100%;
        padding: 20px 24px;
        border-radius: 10px;
        background-color: ${props.bgColor};
        color: #444444;
        font-weight: 700;
        font-size: 18px;
        box-sizing: border-box;
      `}
    >
      <span css={css`display: flex; align-items: center;`}>
        {props.icon}
      </span>
      <span>{props.text}</span>
    </div>
  );
}

export default Alert;
