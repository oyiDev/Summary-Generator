import '../styles/App.css';
import { FaGithub } from 'react-icons/fa';

export default function Footer() {
  return (
    <p className='footer-text'>
      &copy;2025 by{' '}
      <a href='https://github.com/oyiDev' target='_blank' rel='noopener noreferrer'>
        <FaGithub />
      </a>
    </p>
  );
}
