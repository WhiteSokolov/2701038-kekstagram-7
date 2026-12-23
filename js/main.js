import {loadData} from './api.js';
import {initPictures} from './pictures.js';
import {initUploadForm} from './form.js';
import {showLoadErrorMessage} from './messages.js';

initUploadForm();
loadData(initPictures, showLoadErrorMessage);
