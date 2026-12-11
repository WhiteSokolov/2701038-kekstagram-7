import {showBigPicture} from './big-picture.js';

const RENDER_DELAY = 500;

const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const RANDOM_PHOTOS_COUNT = 10;

const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const imgFilters = document.querySelector('.img-filters');
const imgFiltersForm = imgFilters.querySelector('.img-filters__form');

let photos = [];
let currentFilter = Filter.DEFAULT;
let debounceTimeout;

// Сравнение по убыванию количества комментариев
const compareComments = (photoA, photoB) => photoB.comments.length - photoA.comments.length;

// Возвращает массив из 10 случайных неповторяющихся фотографий
const getRandomPhotos = () => {
  const shuffled = photos.slice().sort(() => Math.random() - 0.5);
  return shuffled.slice(0, RANDOM_PHOTOS_COUNT);
};

// Возвращает отфильтрованный массив для текущего фильтра
const getFilteredPhotos = () => {
  switch (currentFilter) {
    case Filter.RANDOM:
      return getRandomPhotos();
    case Filter.DISCUSSED:
      return photos.slice().sort(compareComments);
    default:
      return photos.slice();
  }
};

const createPictureElement = (photo) => {
  const pictureElement = pictureTemplate.cloneNode(true);

  pictureElement.querySelector('.picture__img').src = photo.url;
  pictureElement.querySelector('.picture__img').alt = photo.description;
  pictureElement.querySelector('.picture__likes').textContent = photo.likes;
  pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

  pictureElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    showBigPicture(photo);
  });

  return pictureElement;
};

const removePictures = () => {
  picturesContainer.querySelectorAll('.picture').forEach((picture) => picture.remove());
};

const renderPictures = () => {
  removePictures();

  const fragment = document.createDocumentFragment();
  getFilteredPhotos().forEach((photo) => {
    fragment.append(createPictureElement(photo));
  });
  picturesContainer.append(fragment);
};

// Debounce: откладывает перерисовку на RENDER_DELAY мс,
// сбрасывая таймер при каждом новом клике
const onFilterChange = (evt) => {
  if (!evt.target.classList.contains('img-filters__button')) {
    return;
  }

  if (currentFilter === evt.target.id) {
    return;
  }

  currentFilter = evt.target.id;

  // Переключаем активный класс у кнопок
  imgFiltersForm.querySelectorAll('.img-filters__button').forEach((button) => {
    button.classList.toggle('img-filters__button--active', button.id === currentFilter);
  });

  clearTimeout(debounceTimeout);
  debounceTimeout = setTimeout(renderPictures, RENDER_DELAY);
};

// Заполняет внутренний массив и отрисовывает миниатюры
const initPictures = (loadedPhotos) => {
  photos = loadedPhotos;
  renderPictures();
  imgFilters.classList.remove('img-filters--inactive');
  imgFiltersForm.addEventListener('click', onFilterChange);
};

export {initPictures};
