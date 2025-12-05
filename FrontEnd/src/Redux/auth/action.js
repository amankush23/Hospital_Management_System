import * as types from "./types";
import axios from "axios";

const API = process.env.REACT_APP_BASE_URL;

// ========== LOGIN – NURSE ==========
export const NurseLogin = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.LOGIN_NURSE_REQUEST });

    const res = await axios.post(`${API}/nurses/login`, data);

    dispatch({
      type: types.LOGIN_NURSE_SUCCESS,
      payload: {
        message: res.data.message,
        user: res.data.user,
        token: res.data.token,
      },
    });

    return res.data;
  } catch (error) {
    dispatch({
      type: types.LOGIN_NURSE_ERROR,
      payload: { message: "Error" },
    });
    return { message: "Error" };
  }
};

// ========== LOGIN – DOCTOR ==========
export const DoctorLogin = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.LOGIN_DOCTOR_REQUEST });

    const res = await axios.post(`${API}/doctors/login`, data);

    dispatch({
      type: types.LOGIN_DOCTOR_SUCCESS,
      payload: {
        message: res.data.message,
        user: res.data.user,
        token: res.data.token,
      },
    });

    return res.data;
  } catch (error) {
    dispatch({
      type: types.LOGIN_DOCTOR_ERROR,
      payload: { message: "Error" },
    });
    return { message: "Error" };
  }
};

// ========== LOGIN – ADMIN ==========
export const AdminLogin = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.LOGIN_ADMIN_REQUEST });

    const res = await axios.post(`${API}/admin/login`, data);

    dispatch({
      type: types.LOGIN_ADMIN_SUCCESS,
      payload: {
        message: res.data.message,
        user: res.data.user,
        token: res.data.token,
      },
    });

    return res.data;
  } catch (error) {
    dispatch({
      type: types.LOGIN_ADMIN_ERROR,
      payload: { message: "Error" },
    });
    return { message: "Error" };
  }
};

// ========== REGISTER – DOCTOR ==========
export const DoctorRegister = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.REGISTER_DOCTOR_REQUEST });

    const res = await axios.post(`${API}/doctors/register`, data);

    return res.data;
  } catch (error) {
    dispatch({
      type: types.REGISTER_DOCTOR_ERROR,
      payload: { message: "Error" },
    });
    return { message: "Error" };
  }
};

// ========== REGISTER – NURSE ==========
export const NurseRegister = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.REGISTER_NURSE_REQUEST });

    const res = await axios.post(`${API}/nurses/register`, data);

    return res.data;
  } catch (error) {
    dispatch({
      type: types.REGISTER_NURSE_ERROR,
      payload: { message: "Error" },
    });
    return { message: "Error" };
  }
};

// ========== REGISTER – ADMIN ==========
export const AdminRegister = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.REGISTER_ADMIN_REQUEST });

    const res = await axios.post(`${API}/admin/register`, data);

    return res.data;
  } catch (error) {
    dispatch({
      type: types.REGISTER_ADMIN_ERROR,
      payload: { message: "Error" },
    });
    return { message: "Error" };
  }
};

// ========== REGISTER – AMBULANCE ==========
export const AmbulanceRegister = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.REGISTER_AMBULANCE_REQUEST });

    const res = await axios.post(`${API}/ambulances/add`, data);

    return res.data;
  } catch (error) {
    dispatch({
      type: types.REGISTER_AMBULANCE_ERROR,
      payload: { message: "Error" },
    });
    return { message: "Error" };
  }
};

// ========== LOGOUT ==========
export const authLogout = () => async (dispatch) => {
  dispatch({ type: types.AUTH_LOGOUT });
};

// ========== UPDATE NURSE ==========
export const UpdateNurse = (data, id) => async (dispatch) => {
  try {
    dispatch({ type: types.EDIT_NURSE_REQUEST });

    const res = await axios.patch(`${API}/nurses/${id}`, data);

    dispatch({ type: types.EDIT_NURSE_SUCCESS, payload: res.data.user });
  } catch (error) {
    dispatch({ type: types.EDIT_NURSE_ERROR });
  }
};

// ========== UPDATE DOCTOR ==========
export const UpdateDoctor = (data, id) => async (dispatch) => {
  try {
    dispatch({ type: types.EDIT_DOCTOR_REQUEST });

    const res = await axios.patch(`${API}/doctors/${id}`, data);

    dispatch({ type: types.EDIT_DOCTOR_SUCCESS, payload: res.data.user });
  } catch (error) {
    dispatch({ type: types.EDIT_DOCTOR_ERROR });
  }
};

// ========== SEND PASSWORD ==========
export const SendPassword = (data) => async () => {
  try {
    const res = await axios.post(`${API}/admin/password`, data);
    return res.data;
  } catch (error) {
    return { message: "Error" };
  }
};

// ========== FORGET PASSWORD ==========
export const forgetPassword = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.FORGET_PASSWORD_REQUEST });

    const res = await axios.post(`${API}/admin/forgot`, data);

    return res.data;
  } catch (error) {
    return { message: "Error" };
  }
};
