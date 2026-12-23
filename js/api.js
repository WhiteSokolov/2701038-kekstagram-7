const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const loadData = (onSuccess, onFail) => {
  const request = new XMLHttpRequest();
  request.open('GET', `${BASE_URL}/data`);
  request.responseType = 'json';

  request.addEventListener('load', () => {
    if (request.status === 200) {
      onSuccess(request.response);
    } else {
      onFail();
    }
  });

  request.addEventListener('error', () => {
    onFail();
  });

  request.send();
};

const sendData = (body, onSuccess, onFail) => {
  const request = new XMLHttpRequest();
  request.open('POST', `${BASE_URL}/`);

  request.addEventListener('load', () => {
    if (request.status === 200) {
      onSuccess();
    } else {
      onFail();
    }
  });

  request.addEventListener('error', () => {
    onFail();
  });

  request.send(body);
};

export {loadData, sendData};
