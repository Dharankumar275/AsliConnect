export const registerApi = async data => {
  // simulate API
  return new Promise(resolve =>
    setTimeout(() => resolve({success: true}), 1000),
  );
};

export const loginApi = async data => {
  return new Promise(resolve =>
    setTimeout(() => resolve({token: 'dummy_token'}), 1000),
  );
};