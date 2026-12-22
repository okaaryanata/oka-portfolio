import { Projects } from '../pages/Projects';
import '../shared/styles/base.css';
import '../shared/styles/demos.css';
import { mount } from './mount';
import { configureOffline } from './offline';
mount(<Projects />);
void configureOffline().catch((error) => console.warn('Offline caching unavailable.', error));
