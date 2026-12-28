// import * as React from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// import Avatar from '@mui/material/Avatar';
// import Button from '@mui/material/Button';
// import CssBaseline from '@mui/material/CssBaseline';
// import TextField from '@mui/material/TextField';
// import Paper from '@mui/material/Paper';
// import Box from '@mui/material/Box';
// import Grid from '@mui/material/Grid';
// import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
// import Typography from '@mui/material/Typography';
// import { createTheme, ThemeProvider } from '@mui/material/styles';
// import { Snackbar, Alert } from '@mui/material';

// const defaultTheme = createTheme();

// export default function Authentication() {

//     const navigate = useNavigate();

//     const [username, setUsername] = React.useState('');
//     const [password, setPassword] = React.useState('');
//     const [name, setName] = React.useState('');

//     const [error, setError] = React.useState('');
//     const [message, setMessage] = React.useState('');

//     const [formState, setFormState] = React.useState(0);
//     const [open, setOpen] = React.useState(false);

//     const handleAuth = async (e) => {
//         e.preventDefault();

//         setError('');

//         try {
//             if (formState === 0) {

//                 // LOGIN
//                 const result = await axios.post(
//                     'http://localhost:8000/api/v1/users/login',
//                     {
//                         username,
//                         password
//                     }
//                 );

//                 localStorage.setItem('token', result.data.token);

//                 navigate('/home');

//             } else {

//                 // REGISTER
//                 const result = await axios.post(
//                     'http://localhost:8000/api/v1/users/register',
//                     {
//                         name,
//                         username,
//                         password
//                     }
//                 );

//                 setMessage(
//                     result.data.message || 'Registration successful! Please login.'
//                 );

//                 setOpen(true);

//                 setName('');
//                 setUsername('');
//                 setPassword('');

//                 setFormState(0);
//             }

//         } catch (err) {

//             console.log(err);

//             setError(
//                 err.response?.data?.message || 'Something went wrong!'
//             );
//         }
//     };

//     return (
//         <ThemeProvider theme={defaultTheme}>

//             <Grid container component="main" sx={{ height: '100vh' }}>

//                 <CssBaseline />

//                 {/* LEFT SIDE - BACKGROUND IMAGE */}

//                 <Grid
//                     item
//                     xs={false}
//                     sm={4}
//                     md={7}
//                     sx={{
//                         backgroundImage: 'url(/background.png)',
//                         backgroundRepeat: 'no-repeat',
//                         backgroundColor: '#10131f',
//                         backgroundSize: 'cover',
//                         backgroundPosition: 'center'
//                     }}
//                 />

//                 {/* RIGHT SIDE - AUTHENTICATION */}

//                 <Grid
//                     item
//                     xs={12}
//                     sm={8}
//                     md={5}
//                     component={Paper}
//                     elevation={6}
//                     square
//                 >

//                     <Box
//                         sx={{
//                             my: 8,
//                             mx: 4,
//                             display: 'flex',
//                             flexDirection: 'column',
//                             alignItems: 'center'
//                         }}
//                     >

//                         <Avatar sx={{ m: 1, bgcolor: '#ff9839' }}>
//                             <LockOutlinedIcon />
//                         </Avatar>

//                         <Typography component="h1" variant="h5">
//                             Apna Video Call
//                         </Typography>

//                         <Typography
//                             variant="body2"
//                             color="text.secondary"
//                             sx={{ mt: 1 }}
//                         >
//                             {formState === 0
//                                 ? 'Welcome back! Login to continue.'
//                                 : 'Create an account to get started.'}
//                         </Typography>

//                         {/* SIGN IN / SIGN UP BUTTONS */}

//                         <Box sx={{ mt: 3 }}>

//                             <Button
//                                 variant={formState === 0 ? 'contained' : 'outlined'}
//                                 onClick={() => {
//                                     setFormState(0);
//                                     setError('');
//                                 }}
//                                 sx={{ mr: 1 }}
//                             >
//                                 Sign In
//                             </Button>

//                             <Button
//                                 variant={formState === 1 ? 'contained' : 'outlined'}
//                                 onClick={() => {
//                                     setFormState(1);
//                                     setError('');
//                                 }}
//                             >
//                                 Sign Up
//                             </Button>

//                         </Box>

//                         {/* AUTHENTICATION FORM */}

//                         <Box
//                             component="form"
//                             onSubmit={handleAuth}
//                             noValidate
//                             sx={{ mt: 2, width: '100%' }}
//                         >

//                             {formState === 1 && (

//                                 <TextField
//                                     margin="normal"
//                                     required
//                                     fullWidth
//                                     label="Full Name"
//                                     value={name}
//                                     onChange={(e) => setName(e.target.value)}
//                                     autoFocus
//                                 />

//                             )}

//                             <TextField
//                                 margin="normal"
//                                 required
//                                 fullWidth
//                                 label="Username"
//                                 value={username}
//                                 onChange={(e) => setUsername(e.target.value)}
//                                 autoFocus={formState === 0}
//                             />

//                             <TextField
//                                 margin="normal"
//                                 required
//                                 fullWidth
//                                 name="password"
//                                 label="Password"
//                                 type="password"
//                                 value={password}
//                                 onChange={(e) => setPassword(e.target.value)}
//                             />

//                             {/* ERROR MESSAGE */}

//                             {error && (
//                                 <Typography
//                                     sx={{ mt: 1 }}
//                                     color="error"
//                                     variant="body2"
//                                 >
//                                     {error}
//                                 </Typography>
//                             )}

//                             <Button
//                                 type="submit"
//                                 fullWidth
//                                 variant="contained"
//                                 sx={{
//                                     mt: 3,
//                                     mb: 2,
//                                     bgcolor: '#ff9839',
//                                     '&:hover': {
//                                         bgcolor: '#e98225'
//                                     }
//                                 }}
//                             >
//                                 {formState === 0 ? 'Login' : 'Register'}
//                             </Button>

//                         </Box>

//                     </Box>

//                 </Grid>

//             </Grid>

//             {/* SUCCESS MESSAGE */}

//             <Snackbar
//                 open={open}
//                 autoHideDuration={4000}
//                 onClose={() => setOpen(false)}
//                 anchorOrigin={{
//                     vertical: 'bottom',
//                     horizontal: 'center'
//                 }}
//             >
//                 <Alert
//                     onClose={() => setOpen(false)}
//                     severity="success"
//                     variant="filled"
//                 >
//                     {message}
//                 </Alert>
//             </Snackbar>

//         </ThemeProvider>
//     );
// }


// import * as React from 'react';

// import Avatar from '@mui/material/Avatar';
// import Button from '@mui/material/Button';
// import CssBaseline from '@mui/material/CssBaseline';
// import TextField from '@mui/material/TextField';
// import Paper from '@mui/material/Paper';
// import Box from '@mui/material/Box';
// import Grid from '@mui/material/Grid';
// import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
// import Typography from '@mui/material/Typography';

// import { createTheme, ThemeProvider } from '@mui/material/styles';
// import { Snackbar, Alert } from '@mui/material';

// import { AuthContext } from '../contexts/AuthContext';

// const defaultTheme = createTheme();

// export default function Authentication() {

//     const { handleRegister, handleLogin } = React.useContext(AuthContext);

//     const [username, setUsername] = React.useState('');
//     const [password, setPassword] = React.useState('');
//     const [name, setName] = React.useState('');

//     const [error, setError] = React.useState('');
//     const [message, setMessage] = React.useState('');

//     const [formState, setFormState] = React.useState(0);
//     const [open, setOpen] = React.useState(false);

//     // HANDLE LOGIN AND REGISTRATION
//     const handleAuth = async (e) => {

//         e.preventDefault();
//         setError('');

//         try {

//             if (formState === 0) {

//                 // LOGIN
//                 await handleLogin(username, password);

//             } else {

//                 // REGISTER
//                 const result = await handleRegister(
//                     name,
//                     username,
//                     password
//                 );

//                 setUsername('');
//                 setPassword('');
//                 setName('');

//                 setMessage(result || 'Registration successful! Please login.');

//                 setOpen(true);

//                 setFormState(0);
//             }

//         } catch (err) {

//             console.log(err);

//             setError(
//                 err.response?.data?.message || 'Something went wrong!'
//             );

//         }
//     };

//     return (

//         <ThemeProvider theme={defaultTheme}>

//             <Grid container component="main" sx={{ height: '100vh' }}>

//                 <CssBaseline />

//                 {/* LEFT SIDE - BACKGROUND IMAGE */}

//                 <Grid
//                     item
//                     xs={false}
//                     sm={4}
//                     md={7}
//                     sx={{
//                         backgroundImage: 'url(/background.png)',
//                         backgroundRepeat: 'no-repeat',
//                         backgroundColor: '#10131f',
//                         backgroundSize: 'cover',
//                         backgroundPosition: 'center'
//                     }}
//                 />

//                 {/* RIGHT SIDE - AUTHENTICATION */}

//                 <Grid
//                     item
//                     xs={12}
//                     sm={8}
//                     md={5}
//                     component={Paper}
//                     elevation={6}
//                     square
//                 >

//                     <Box
//                         sx={{
//                             my: 8,
//                             mx: 4,
//                             display: 'flex',
//                             flexDirection: 'column',
//                             alignItems: 'center'
//                         }}
//                     >

//                         <Avatar sx={{ m: 1, bgcolor: '#ff9839' }}>
//                             <LockOutlinedIcon />
//                         </Avatar>

//                         <Typography component="h1" variant="h5">
//                             Apna Video Call
//                         </Typography>

//                         <Typography
//                             variant="body2"
//                             color="text.secondary"
//                             sx={{ mt: 1 }}
//                         >
//                             {formState === 0
//                                 ? 'Welcome back! Login to continue.'
//                                 : 'Create an account to get started.'}
//                         </Typography>

//                         {/* SIGN IN / SIGN UP BUTTONS */}

//                         <Box sx={{ mt: 3 }}>

//                             <Button
//                                 variant={formState === 0 ? 'contained' : 'outlined'}
//                                 onClick={() => {
//                                     setFormState(0);
//                                     setError('');
//                                 }}
//                                 sx={{ mr: 1 }}
//                             >
//                                 Sign In
//                             </Button>

//                             <Button
//                                 variant={formState === 1 ? 'contained' : 'outlined'}
//                                 onClick={() => {
//                                     setFormState(1);
//                                     setError('');
//                                 }}
//                             >
//                                 Sign Up
//                             </Button>

//                         </Box>

//                         {/* AUTHENTICATION FORM */}

//                         <Box
//                             component="form"
//                             onSubmit={handleAuth}
//                             noValidate
//                             sx={{ mt: 2, width: '100%' }}
//                         >

//                             {formState === 1 && (

//                                 <TextField
//                                     margin="normal"
//                                     required
//                                     fullWidth
//                                     label="Full Name"
//                                     value={name}
//                                     onChange={(e) => setName(e.target.value)}
//                                     autoFocus
//                                 />

//                             )}

//                             <TextField
//                                 margin="normal"
//                                 required
//                                 fullWidth
//                                 label="Username"
//                                 value={username}
//                                 onChange={(e) => setUsername(e.target.value)}
//                                 autoFocus={formState === 0}
//                             />

//                             <TextField
//                                 margin="normal"
//                                 required
//                                 fullWidth
//                                 name="password"
//                                 label="Password"
//                                 type="password"
//                                 value={password}
//                                 onChange={(e) => setPassword(e.target.value)}
//                             />

//                             {/* ERROR MESSAGE */}

//                             {error && (
//                                 <Typography
//                                     sx={{ mt: 1 }}
//                                     color="error"
//                                     variant="body2"
//                                 >
//                                     {error}
//                                 </Typography>
//                             )}

//                             {/* SUBMIT BUTTON */}

//                             <Button
//                                 type="submit"
//                                 fullWidth
//                                 variant="contained"
//                                 sx={{
//                                     mt: 3,
//                                     mb: 2,
//                                     bgcolor: '#ff9839',
//                                     '&:hover': {
//                                         bgcolor: '#e98225'
//                                     }
//                                 }}
//                             >
//                                 {formState === 0 ? 'Login' : 'Register'}
//                             </Button>

//                         </Box>

//                     </Box>

//                 </Grid>

//             </Grid>

//             {/* SUCCESS MESSAGE */}

//             <Snackbar
//                 open={open}
//                 autoHideDuration={4000}
//                 onClose={() => setOpen(false)}
//                 anchorOrigin={{
//                     vertical: 'bottom',
//                     horizontal: 'center'
//                 }}
//             >

//                 <Alert
//                     onClose={() => setOpen(false)}
//                     severity="success"
//                     variant="filled"
//                 >
//                     {message}
//                 </Alert>

//             </Snackbar>

//         </ThemeProvider>
//     );
// }
// import * as React from 'react';

// import Avatar from '@mui/material/Avatar';
// import Button from '@mui/material/Button';
// import CssBaseline from '@mui/material/CssBaseline';
// import TextField from '@mui/material/TextField';
// import Paper from '@mui/material/Paper';
// import Box from '@mui/material/Box';
// import Grid from '@mui/material/Grid';
// import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
// import Typography from '@mui/material/Typography';

// import { createTheme, ThemeProvider } from '@mui/material/styles';
// import { Snackbar, Alert } from '@mui/material';

// import { AuthContext } from '../contexts/AuthContext';

// const defaultTheme = createTheme({
//     palette: {
//         mode: 'dark',
//         primary: {
//             main: '#ff9839'
//         },
//         background: {
//             default: '#0b0f19',
//             paper: '#111827'
//         }
//     },
//     typography: {
//         fontFamily: "'Inter', 'Roboto', sans-serif"
//     },
//     shape: {
//         borderRadius: 12
//     }
// });

// export default function Authentication() {

//     const { handleRegister, handleLogin } = React.useContext(AuthContext);

//     const [username, setUsername] = React.useState('');
//     const [password, setPassword] = React.useState('');
//     const [name, setName] = React.useState('');

//     const [error, setError] = React.useState('');
//     const [message, setMessage] = React.useState('');

//     const [formState, setFormState] = React.useState(0);
//     const [open, setOpen] = React.useState(false);

//     // HANDLE LOGIN AND REGISTRATION
//     const handleAuth = async (e) => {

//         e.preventDefault();
//         setError('');

//         try {

//             if (formState === 0) {

//                 await handleLogin(username, password);

//             } else {

//                 const result = await handleRegister(
//                     name,
//                     username,
//                     password
//                 );

//                 setUsername('');
//                 setPassword('');
//                 setName('');

//                 setMessage(result || 'Registration successful! Please login.');

//                 setOpen(true);
//                 setFormState(0);
//             }

//         } catch (err) {

//             console.log(err);

//             setError(
//                 err.response?.data?.message || 'Something went wrong!'
//             );
//         }
//     };

//     // COMMON INPUT STYLING
//     const inputStyles = {
//         width: '100%',

//         '& .MuiOutlinedInput-root': {
//             borderRadius: '12px',
//             color: '#ffffff',
//             backgroundColor: 'rgba(255,255,255,0.04)',

//             '& fieldset': {
//                 borderColor: 'rgba(255,255,255,0.15)'
//             },

//             '&:hover fieldset': {
//                 borderColor: '#ff9839'
//             },

//             '&.Mui-focused fieldset': {
//                 borderColor: '#ff9839'
//             }
//         },

//         '& .MuiInputLabel-root': {
//             color: '#9ca3af'
//         },

//         '& .MuiInputLabel-root.Mui-focused': {
//             color: '#ff9839'
//         }
//     };

//     return (

//         <ThemeProvider theme={defaultTheme}>

//             <CssBaseline />

//             <Grid
//                 container
//                 component="main"
//                 sx={{
//                     minHeight: '100vh',
//                     width: '100%',
//                     backgroundColor: '#0b0f19',
//                     overflowX: 'hidden'
//                 }}
//             >

//                 {/* LEFT SIDE - BACKGROUND IMAGE */}

//                 <Grid
//                     item
//                     xs={false}
//                     sm={4}
//                     md={7}
//                     sx={{
//                         backgroundImage: `
//                             linear-gradient(
//                                 rgba(10,15,25,0.25),
//                                 rgba(10,15,25,0.65)
//                             ),
//                             url(/background.png)
//                         `,
//                         backgroundRepeat: 'no-repeat',
//                         backgroundSize: 'cover',
//                         backgroundPosition: 'center',
//                         display: {
//                             xs: 'none',
//                             sm: 'block'
//                         },
//                         position: 'relative',
//                         minHeight: '100vh',
//                         overflow: 'hidden'
//                     }}
//                 >

//                     <Box
//                         sx={{
//                             position: 'absolute',
//                             bottom: {
//                                 sm: '10%',
//                                 md: '12%'
//                             },
//                             left: {
//                                 sm: '7%',
//                                 md: '10%'
//                             },
//                             right: '7%',
//                             maxWidth: '550px'
//                         }}
//                     >

//                         <Typography
//                             variant="h3"
//                             sx={{
//                                 color: '#ffffff',
//                                 fontWeight: 800,
//                                 fontSize: {
//                                     sm: '2rem',
//                                     md: '3rem'
//                                 },
//                                 mb: 2,
//                                 letterSpacing: '-1px'
//                             }}
//                         >
//                             Connect.
//                             <br />
//                             Communicate.
//                             <br />
//                             Collaborate.
//                         </Typography>

//                         <Typography
//                             variant="h6"
//                             sx={{
//                                 color: 'rgba(255,255,255,0.75)',
//                                 fontWeight: 400,
//                                 fontSize: {
//                                     sm: '1rem',
//                                     md: '1.25rem'
//                                 },
//                                 lineHeight: 1.7
//                             }}
//                         >
//                             Experience seamless video meetings
//                             and stay connected with the people
//                             who matter.
//                         </Typography>

//                     </Box>

//                 </Grid>

//                 {/* RIGHT SIDE - AUTHENTICATION */}

//                 <Grid
//                     item
//                     xs={12}
//                     sm={8}
//                     md={5}
//                     component={Paper}
//                     elevation={0}
//                     square
//                     sx={{
//                         background: '#0f1423',
//                         color: '#ffffff',
//                         display: 'flex',
//                         alignItems: 'center',
//                         justifyContent: 'center',
//                         minHeight: '100vh',
//                         boxSizing: 'border-box',
//                         px: {
//                             xs: 3,
//                             sm: 3,
//                             md: 4
//                         },
//                         py: {
//                             xs: 5,
//                             sm: 5,
//                             md: 4
//                         },
//                         borderLeft: {
//                             sm: '1px solid rgba(255,255,255,0.06)'
//                         }
//                     }}
//                 >

//                     <Box
//                         sx={{
//                             width: '100%',
//                             maxWidth: '420px',
//                             mx: 'auto',
//                             display: 'flex',
//                             flexDirection: 'column',
//                             alignItems: 'center',
//                             boxSizing: 'border-box'
//                         }}
//                     >

//                         {/* LOGO */}

//                         <Avatar
//                             sx={{
//                                 width: 65,
//                                 height: 65,
//                                 mb: 2,
//                                 bgcolor: '#ff9839',
//                                 color: '#111827',
//                                 boxShadow: '0 0 30px rgba(255,152,57,0.25)'
//                             }}
//                         >
//                             <LockOutlinedIcon sx={{ fontSize: 30 }} />
//                         </Avatar>

//                         {/* TITLE */}

//                         <Typography
//                             component="h1"
//                             sx={{
//                                 color: '#ffffff',
//                                 fontWeight: 800,
//                                 fontSize: {
//                                     xs: '1.8rem',
//                                     sm: '2rem',
//                                     md: '2.2rem'
//                                 },
//                                 letterSpacing: '-1px',
//                                 textAlign: 'center'
//                             }}
//                         >
//                             Apna Video Call
//                             <Box
//                                 component="span"
//                                 sx={{ color: '#ff9839' }}
//                             >
//                                 .
//                             </Box>
//                         </Typography>

//                         <Typography
//                             variant="body2"
//                             sx={{
//                                 mt: 1,
//                                 color: '#9ca3af',
//                                 textAlign: 'center'
//                             }}
//                         >
//                             {formState === 0
//                                 ? 'Welcome back! Login to continue.'
//                                 : 'Create your account and get started.'}
//                         </Typography>

//                         {/* SIGN IN / SIGN UP */}

//                         <Box
//                             sx={{
//                                 mt: 4,
//                                 p: 0.7,
//                                 display: 'flex',
//                                 gap: 1,
//                                 width: '100%',
//                                 background: 'rgba(255,255,255,0.05)',
//                                 borderRadius: '12px',
//                                 boxSizing: 'border-box'
//                             }}
//                         >

//                             <Button
//                                 fullWidth
//                                 onClick={() => {
//                                     setFormState(0);
//                                     setError('');
//                                 }}
//                                 sx={{
//                                     py: 1.2,
//                                     borderRadius: '9px',
//                                     fontWeight: 700,
//                                     textTransform: 'none',
//                                     color: formState === 0 ? '#111827' : '#9ca3af',
//                                     backgroundColor: formState === 0
//                                         ? '#ff9839'
//                                         : 'transparent',
//                                     '&:hover': {
//                                         backgroundColor: formState === 0
//                                             ? '#ffad5e'
//                                             : 'rgba(255,255,255,0.06)'
//                                     }
//                                 }}
//                             >
//                                 Sign In
//                             </Button>

//                             <Button
//                                 fullWidth
//                                 onClick={() => {
//                                     setFormState(1);
//                                     setError('');
//                                 }}
//                                 sx={{
//                                     py: 1.2,
//                                     borderRadius: '9px',
//                                     fontWeight: 700,
//                                     textTransform: 'none',
//                                     color: formState === 1 ? '#111827' : '#9ca3af',
//                                     backgroundColor: formState === 1
//                                         ? '#ff9839'
//                                         : 'transparent',
//                                     '&:hover': {
//                                         backgroundColor: formState === 1
//                                             ? '#ffad5e'
//                                             : 'rgba(255,255,255,0.06)'
//                                     }
//                                 }}
//                             >
//                                 Sign Up
//                             </Button>

//                         </Box>

//                         {/* AUTHENTICATION FORM */}

//                         <Box
//                             component="form"
//                             onSubmit={handleAuth}
//                             noValidate
//                             sx={{
//                                 mt: 2,
//                                 width: '100%',
//                                 display: 'flex',
//                                 flexDirection: 'column',
//                                 gap: 1,
//                                 boxSizing: 'border-box'
//                             }}
//                         >

//                             {/* FULL NAME */}

//                             {formState === 1 && (

//                                 <TextField
//                                     margin="normal"
//                                     required
//                                     fullWidth
//                                     label="Full Name"
//                                     value={name}
//                                     onChange={(e) => setName(e.target.value)}
//                                     autoFocus
//                                     sx={inputStyles}
//                                 />

//                             )}

//                             {/* USERNAME */}

//                             <TextField
//                                 margin="normal"
//                                 required
//                                 fullWidth
//                                 label="Username"
//                                 value={username}
//                                 onChange={(e) => setUsername(e.target.value)}
//                                 autoFocus={formState === 0}
//                                 sx={inputStyles}
//                             />

//                             {/* PASSWORD */}

//                             <TextField
//                                 margin="normal"
//                                 required
//                                 fullWidth
//                                 name="password"
//                                 label="Password"
//                                 type="password"
//                                 value={password}
//                                 onChange={(e) => setPassword(e.target.value)}
//                                 sx={inputStyles}
//                             />

//                             {/* ERROR MESSAGE */}

//                             {error && (

//                                 <Box
//                                     sx={{
//                                         mt: 1,
//                                         p: 1.5,
//                                         borderRadius: '10px',
//                                         background: 'rgba(239,68,68,0.1)',
//                                         border: '1px solid rgba(239,68,68,0.25)'
//                                     }}
//                                 >

//                                     <Typography
//                                         sx={{
//                                             color: '#f87171',
//                                             fontSize: '0.85rem'
//                                         }}
//                                     >
//                                         {error}
//                                     </Typography>

//                                 </Box>

//                             )}

//                             {/* SUBMIT BUTTON */}

//                             <Button
//                                 type="submit"
//                                 fullWidth
//                                 variant="contained"
//                                 sx={{
//                                     mt: 2,
//                                     py: 1.5,
//                                     borderRadius: '12px',
//                                     fontSize: '16px',
//                                     fontWeight: 700,
//                                     textTransform: 'none',
//                                     background: '#ff9839',
//                                     color: '#111827',
//                                     boxShadow: '0 5px 20px rgba(255,152,57,0.2)',
//                                     transition: 'all 0.3s ease',

//                                     '&:hover': {
//                                         background: '#ffad5e',
//                                         transform: 'translateY(-2px)',
//                                         boxShadow: '0 8px 25px rgba(255,152,57,0.3)'
//                                     }
//                                 }}
//                             >
//                                 {formState === 0 ? 'Login' : 'Create Account'}
//                             </Button>

//                         </Box>

//                         {/* FOOTER */}

//                         <Typography
//                             variant="caption"
//                             sx={{
//                                 mt: 3,
//                                 color: '#6b7280',
//                                 textAlign: 'center',
//                                 lineHeight: 1.6
//                             }}
//                         >
//                             Secure video meetings. Anytime, anywhere.
//                         </Typography>

//                     </Box>

//                 </Grid>

//             </Grid>

//             {/* SUCCESS MESSAGE */}

//             <Snackbar
//                 open={open}
//                 autoHideDuration={4000}
//                 onClose={() => setOpen(false)}
//                 anchorOrigin={{
//                     vertical: 'bottom',
//                     horizontal: 'center'
//                 }}
//             >

//                 <Alert
//                     onClose={() => setOpen(false)}
//                     severity="success"
//                     variant="filled"
//                 >
//                     {message}
//                 </Alert>

//             </Snackbar>

//         </ThemeProvider>
//     );
// }



// import * as React from 'react';

// import {
//     Avatar,
//     Box,
//     Button,
//     CssBaseline,
//     Paper,
//     TextField,
//     Typography,
//     Snackbar,
//     Alert,
//     InputAdornment
// } from '@mui/material';

// import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
// import VideoCallRoundedIcon from '@mui/icons-material/VideoCallRounded';

// import { createTheme, ThemeProvider } from '@mui/material/styles';
// import { AuthContext } from '../contexts/AuthContext';

// const theme = createTheme({
//     palette: {
//         mode: 'dark',
//         primary: {
//             main: '#ff9839'
//         },
//         background: {
//             default: '#090d18',
//             paper: '#111827'
//         }
//     },
//     typography: {
//         fontFamily: "'Inter', 'Roboto', sans-serif"
//     },
//     shape: {
//         borderRadius: 14
//     }
// });

// export default function Authentication() {

//     const { handleRegister, handleLogin } =
//         React.useContext(AuthContext);

//     const [username, setUsername] = React.useState('');
//     const [password, setPassword] = React.useState('');
//     const [name, setName] = React.useState('');

//     const [error, setError] = React.useState('');
//     const [message, setMessage] = React.useState('');

//     const [formState, setFormState] = React.useState(0);
//     const [open, setOpen] = React.useState(false);

//     const handleAuth = async (e) => {
//         e.preventDefault();
//         setError('');

//         try {
//             if (formState === 0) {

//                 await handleLogin(username, password);

//             } else {

//                 const result = await handleRegister(
//                     name,
//                     username,
//                     password
//                 );

//                 setUsername('');
//                 setPassword('');
//                 setName('');

//                 setMessage(
//                     result || 'Registration successful! Please login.'
//                 );

//                 setOpen(true);
//                 setFormState(0);
//             }

//         } catch (err) {
//             console.log(err);

//             setError(
//                 err.response?.data?.message ||
//                 'Something went wrong!'
//             );
//         }
//     };

//     const inputStyles = {
//         '& .MuiOutlinedInput-root': {
//             borderRadius: '12px',
//             backgroundColor: 'rgba(255,255,255,0.035)',
//             transition: 'all 0.25s ease',

//             '& fieldset': {
//                 borderColor: 'rgba(255,255,255,0.10)'
//             },

//             '&:hover fieldset': {
//                 borderColor: 'rgba(255,152,57,0.6)'
//             },

//             '&.Mui-focused fieldset': {
//                 borderColor: '#ff9839',
//                 borderWidth: '1.5px'
//             }
//         },

//         '& .MuiInputLabel-root': {
//             color: '#929caf'
//         },

//         '& .MuiInputLabel-root.Mui-focused': {
//             color: '#ff9839'
//         },

//         '& input': {
//             color: '#ffffff',
//             padding: '15px'
//         }
//     };

//     return (
//         <ThemeProvider theme={theme}>
//             <CssBaseline />

//             <Box
//                 sx={{
//                     minHeight: '100vh',
//                     width: '100%',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     position: 'relative',
//                     overflow: 'hidden',
//                     px: 2,
//                     py: 4,
//                     background: `
//                         radial-gradient(
//                             ellipse at 15% 15%,
//                             rgba(255,152,57,0.12),
//                             transparent 35%
//                         ),
//                         radial-gradient(
//                             ellipse at 85% 85%,
//                             rgba(79,70,229,0.12),
//                             transparent 35%
//                         ),
//                         #090d18
//                     `
//                 }}
//             >

//                 {/* Background Decoration */}

//                 <Box
//                     sx={{
//                         position: 'absolute',
//                         width: 350,
//                         height: 350,
//                         borderRadius: '50%',
//                         background: 'rgba(255,152,57,0.07)',
//                         filter: 'blur(100px)',
//                         top: '-150px',
//                         right: '-100px',
//                         pointerEvents: 'none'
//                     }}
//                 />

//                 <Box
//                     sx={{
//                         position: 'absolute',
//                         width: 350,
//                         height: 350,
//                         borderRadius: '50%',
//                         background: 'rgba(99,102,241,0.08)',
//                         filter: 'blur(100px)',
//                         bottom: '-150px',
//                         left: '-100px',
//                         pointerEvents: 'none'
//                     }}
//                 />

//                 {/* Main Authentication Card */}

//                 <Paper
//                     elevation={0}
//                     sx={{
//                         width: '100%',
//                         maxWidth: '440px',
//                         position: 'relative',
//                         zIndex: 1,
//                         p: {
//                             xs: 3,
//                             sm: 4.5
//                         },
//                         borderRadius: '24px',
//                         background: 'rgba(17,24,39,0.88)',
//                         backdropFilter: 'blur(24px)',
//                         border: '1px solid rgba(255,255,255,0.09)',
//                         boxShadow: `
//                             0 25px 80px rgba(0,0,0,0.45),
//                             0 0 50px rgba(255,152,57,0.035)
//                         `
//                     }}
//                 >

//                     {/* Logo */}

//                     <Box
//                         sx={{
//                             display: 'flex',
//                             flexDirection: 'column',
//                             alignItems: 'center',
//                             mb: 3.5
//                         }}
//                     >

//                         <Avatar
//                             sx={{
//                                 width: 68,
//                                 height: 68,
//                                 mb: 2,
//                                 bgcolor: 'rgba(255,152,57,0.13)',
//                                 color: '#ff9839',
//                                 border: '1px solid rgba(255,152,57,0.25)',
//                                 boxShadow: '0 0 35px rgba(255,152,57,0.12)'
//                             }}
//                         >
//                             <VideoCallRoundedIcon
//                                 sx={{ fontSize: 37 }}
//                             />
//                         </Avatar>

//                         <Typography
//                             component="h1"
//                             sx={{
//                                 fontSize: '1.9rem',
//                                 fontWeight: 800,
//                                 letterSpacing: '-1px',
//                                 color: '#ffffff'
//                             }}
//                         >
//                             Video Call
//                             <Box
//                                 component="span"
//                                 sx={{ color: '#ff9839' }}
//                             >
//                                 .
//                             </Box>
//                         </Typography>

//                         <Typography
//                             sx={{
//                                 mt: 1,
//                                 color: '#929caf',
//                                 fontSize: '0.85rem',
//                                 textAlign: 'center'
//                             }}
//                         >
//                             {formState === 0
//                                 ? 'Welcome back! Sign in to continue.'
//                                 : 'Create your account and start connecting.'}
//                         </Typography>

//                     </Box>

//                     {/* Authentication Tabs */}

//                     <Box
//                         sx={{
//                             display: 'flex',
//                             p: 0.7,
//                             gap: 1,
//                             borderRadius: '13px',
//                             background: 'rgba(255,255,255,0.045)',
//                             mb: 3
//                         }}
//                     >

//                         {['Sign In', 'Sign Up'].map((tab, index) => (
//                             <Button
//                                 key={tab}
//                                 fullWidth
//                                 onClick={() => {
//                                     setFormState(index);
//                                     setError('');
//                                 }}
//                                 sx={{
//                                     py: 1.2,
//                                     borderRadius: '10px',
//                                     textTransform: 'none',
//                                     fontWeight: 700,
//                                     fontSize: '0.9rem',
//                                     color: formState === index
//                                         ? '#111827'
//                                         : '#9ca3af',
//                                     background: formState === index
//                                         ? '#ff9839'
//                                         : 'transparent',

//                                     '&:hover': {
//                                         background: formState === index
//                                             ? '#ffad5e'
//                                             : 'rgba(255,255,255,0.07)'
//                                     }
//                                 }}
//                             >
//                                 {tab}
//                             </Button>
//                         ))}

//                     </Box>

//                     {/* Form */}

//                     <Box
//                         component="form"
//                         onSubmit={handleAuth}
//                         sx={{
//                             display: 'flex',
//                             flexDirection: 'column',
//                             gap: 2
//                         }}
//                     >

//                         {formState === 1 && (
//                             <TextField
//                                 fullWidth
//                                 required
//                                 label="Full Name"
//                                 value={name}
//                                 onChange={(e) =>
//                                     setName(e.target.value)
//                                 }
//                                 autoFocus
//                                 sx={inputStyles}
//                             />
//                         )}

//                         <TextField
//                             fullWidth
//                             required
//                             label="Username"
//                             value={username}
//                             onChange={(e) =>
//                                 setUsername(e.target.value)
//                             }
//                             autoFocus={formState === 0}
//                             sx={inputStyles}
//                         />

//                         <TextField
//                             fullWidth
//                             required
//                             name="password"
//                             label="Password"
//                             type="password"
//                             value={password}
//                             onChange={(e) =>
//                                 setPassword(e.target.value)
//                             }
//                             sx={inputStyles}
//                         />

//                         {/* Error Message */}

//                         {error && (
//                             <Box
//                                 sx={{
//                                     p: 1.5,
//                                     borderRadius: '10px',
//                                     background: 'rgba(239,68,68,0.09)',
//                                     border: '1px solid rgba(239,68,68,0.2)'
//                                 }}
//                             >
//                                 <Typography
//                                     sx={{
//                                         color: '#f87171',
//                                         fontSize: '0.85rem'
//                                     }}
//                                 >
//                                     {error}
//                                 </Typography>
//                             </Box>
//                         )}

//                         {/* Submit Button */}

//                         <Button
//                             type="submit"
//                             fullWidth
//                             variant="contained"
//                             sx={{
//                                 mt: 1,
//                                 py: 1.6,
//                                 borderRadius: '12px',
//                                 background: '#ff9839',
//                                 color: '#111827',
//                                 fontWeight: 800,
//                                 fontSize: '0.95rem',
//                                 textTransform: 'none',
//                                 boxShadow: '0 8px 25px rgba(255,152,57,0.16)',
//                                 transition: 'all 0.25s ease',

//                                 '&:hover': {
//                                     background: '#ffad5e',
//                                     transform: 'translateY(-2px)',
//                                     boxShadow: '0 12px 30px rgba(255,152,57,0.25)'
//                                 }
//                             }}
//                         >
//                             {formState === 0
//                                 ? 'Sign In'
//                                 : 'Create Account'}
//                         </Button>

//                     </Box>

//                     {/* Footer */}

//                     <Box
//                         sx={{
//                             mt: 3.5,
//                             pt: 2.5,
//                             borderTop: '1px solid rgba(255,255,255,0.07)',
//                             display: 'flex',
//                             alignItems: 'center',
//                             justifyContent: 'center',
//                             gap: 1
//                         }}
//                     >

//                         <LockOutlinedIcon
//                             sx={{
//                                 fontSize: 14,
//                                 color: '#ff9839'
//                             }}
//                         />

//                         <Typography
//                             sx={{
//                                 fontSize: '0.75rem',
//                                 color: '#788397'
//                             }}
//                         >
//                             Secure video meetings. Anytime, anywhere.
//                         </Typography>

//                     </Box>

//                 </Paper>

//             </Box>

//             {/* Registration Success Notification */}

//             <Snackbar
//                 open={open}
//                 autoHideDuration={4000}
//                 onClose={() => setOpen(false)}
//                 anchorOrigin={{
//                     vertical: 'bottom',
//                     horizontal: 'center'
//                 }}
//             >
//                 <Alert
//                     onClose={() => setOpen(false)}
//                     severity="success"
//                     variant="filled"
//                 >
//                     {message}
//                 </Alert>
//             </Snackbar>

//         </ThemeProvider>
//     );
// }


// import * as React from 'react';

// import {
//     Avatar,
//     Box,
//     Button,
//     CssBaseline,
//     Paper,
//     TextField,
//     Typography,
//     Snackbar,
//     Alert
// } from '@mui/material';

// import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
// import VideoCallRoundedIcon from '@mui/icons-material/VideoCallRounded';

// import { createTheme, ThemeProvider } from '@mui/material/styles';
// import { useLocation } from 'react-router-dom';

// import { AuthContext } from '../contexts/AuthContext';


// const theme = createTheme({
//     palette: {
//         mode: 'dark',
//         primary: {
//             main: '#ff9839'
//         },
//         background: {
//             default: '#090d18',
//             paper: '#111827'
//         }
//     },
//     typography: {
//         fontFamily: "'Inter', 'Roboto', sans-serif"
//     },
//     shape: {
//         borderRadius: 14
//     }
// });


// export default function Authentication() {

//     const location = useLocation();

//     const { handleRegister, handleLogin } =
//         React.useContext(AuthContext);

//     const [username, setUsername] = React.useState('');
//     const [password, setPassword] = React.useState('');
//     const [name, setName] = React.useState('');

//     const [error, setError] = React.useState('');
//     const [message, setMessage] = React.useState('');

//     // 0 = Sign In, 1 = Sign Up
//     const [formState, setFormState] = React.useState(
//         location.state?.mode === 'signup' ? 1 : 0
//     );

//     const [open, setOpen] = React.useState(false);


//     const handleAuth = async (e) => {

//         e.preventDefault();
//         setError('');

//         try {

//             if (formState === 0) {

//                 await handleLogin(username, password);

//             } else {

//                 const result = await handleRegister(
//                     name,
//                     username,
//                     password
//                 );

//                 setUsername('');
//                 setPassword('');
//                 setName('');

//                 setMessage(
//                     result || 'Registration successful! Please login.'
//                 );

//                 setOpen(true);
//                 setFormState(0);

//             }

//         } catch (err) {

//             console.log(err);

//             setError(
//                 err.response?.data?.message ||
//                 'Something went wrong!'
//             );

//         }

//     };


//     const inputStyles = {

//         '& .MuiOutlinedInput-root': {
//             borderRadius: '12px',
//             backgroundColor: 'rgba(255,255,255,0.035)',
//             transition: 'all 0.25s ease',

//             '& fieldset': {
//                 borderColor: 'rgba(255,255,255,0.10)'
//             },

//             '&:hover fieldset': {
//                 borderColor: 'rgba(255,152,57,0.6)'
//             },

//             '&.Mui-focused fieldset': {
//                 borderColor: '#ff9839',
//                 borderWidth: '1.5px'
//             }
//         },

//         '& .MuiInputLabel-root': {
//             color: '#929caf'
//         },

//         '& .MuiInputLabel-root.Mui-focused': {
//             color: '#ff9839'
//         },

//         '& input': {
//             color: '#ffffff',
//             padding: '15px'
//         }

//     };


//     return (

//         <ThemeProvider theme={theme}>

//             <CssBaseline />

//             <Box
//                 sx={{
//                     minHeight: '100vh',
//                     width: '100%',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     position: 'relative',
//                     overflow: 'hidden',
//                     px: 2,
//                     py: 4,
//                     background: `
//                         radial-gradient(
//                             ellipse at 15% 15%,
//                             rgba(255,152,57,0.12),
//                             transparent 35%
//                         ),
//                         radial-gradient(
//                             ellipse at 85% 85%,
//                             rgba(79,70,229,0.12),
//                             transparent 35%
//                         ),
//                         #090d18
//                     `
//                 }}
//             >

//                 {/* Background Decoration */}

//                 <Box
//                     sx={{
//                         position: 'absolute',
//                         width: 350,
//                         height: 350,
//                         borderRadius: '50%',
//                         background: 'rgba(255,152,57,0.07)',
//                         filter: 'blur(100px)',
//                         top: '-150px',
//                         right: '-100px',
//                         pointerEvents: 'none'
//                     }}
//                 />

//                 <Box
//                     sx={{
//                         position: 'absolute',
//                         width: 350,
//                         height: 350,
//                         borderRadius: '50%',
//                         background: 'rgba(99,102,241,0.08)',
//                         filter: 'blur(100px)',
//                         bottom: '-150px',
//                         left: '-100px',
//                         pointerEvents: 'none'
//                     }}
//                 />


//                 {/* Main Authentication Card */}

//                 <Paper
//                     elevation={0}
//                     sx={{
//                         width: '100%',
//                         maxWidth: '440px',
//                         position: 'relative',
//                         zIndex: 1,
//                         p: {
//                             xs: 3,
//                             sm: 4.5
//                         },
//                         borderRadius: '24px',
//                         background: 'rgba(17,24,39,0.88)',
//                         backdropFilter: 'blur(24px)',
//                         border: '1px solid rgba(255,255,255,0.09)',
//                         boxShadow: `
//                             0 25px 80px rgba(0,0,0,0.45),
//                             0 0 50px rgba(255,152,57,0.035)
//                         `
//                     }}
//                 >

//                     {/* Logo */}

//                     <Box
//                         sx={{
//                             display: 'flex',
//                             flexDirection: 'column',
//                             alignItems: 'center',
//                             mb: 3.5
//                         }}
//                     >

//                         <Avatar
//                             sx={{
//                                 width: 68,
//                                 height: 68,
//                                 mb: 2,
//                                 bgcolor: 'rgba(255,152,57,0.13)',
//                                 color: '#ff9839',
//                                 border: '1px solid rgba(255,152,57,0.25)',
//                                 boxShadow: '0 0 35px rgba(255,152,57,0.12)'
//                             }}
//                         >

//                             <VideoCallRoundedIcon
//                                 sx={{ fontSize: 37 }}
//                             />

//                         </Avatar>

//                         <Typography
//                             component="h1"
//                             sx={{
//                                 fontSize: '1.9rem',
//                                 fontWeight: 800,
//                                 letterSpacing: '-1px',
//                                 color: '#ffffff'
//                             }}
//                         >
//                             Video Call

//                             <Box
//                                 component="span"
//                                 sx={{ color: '#ff9839' }}
//                             >
//                                 .
//                             </Box>

//                         </Typography>

//                         <Typography
//                             sx={{
//                                 mt: 1,
//                                 color: '#929caf',
//                                 fontSize: '0.85rem',
//                                 textAlign: 'center'
//                             }}
//                         >

//                             {formState === 0
//                                 ? 'Welcome back! Sign in to continue.'
//                                 : 'Create your account and start connecting.'}

//                         </Typography>

//                     </Box>


//                     {/* Authentication Tabs */}

//                     <Box
//                         sx={{
//                             display: 'flex',
//                             p: 0.7,
//                             gap: 1,
//                             borderRadius: '13px',
//                             background: 'rgba(255,255,255,0.045)',
//                             mb: 3
//                         }}
//                     >

//                         {['Sign In', 'Sign Up'].map((tab, index) => (

//                             <Button
//                                 key={tab}
//                                 fullWidth
//                                 onClick={() => {
//                                     setFormState(index);
//                                     setError('');
//                                 }}
//                                 sx={{
//                                     py: 1.2,
//                                     borderRadius: '10px',
//                                     textTransform: 'none',
//                                     fontWeight: 700,
//                                     fontSize: '0.9rem',

//                                     color: formState === index
//                                         ? '#111827'
//                                         : '#9ca3af',

//                                     background: formState === index
//                                         ? '#ff9839'
//                                         : 'transparent',

//                                     '&:hover': {
//                                         background: formState === index
//                                             ? '#ffad5e'
//                                             : 'rgba(255,255,255,0.07)'
//                                     }
//                                 }}
//                             >
//                                 {tab}
//                             </Button>

//                         ))}

//                     </Box>


//                     {/* Form */}

//                     <Box
//                         component="form"
//                         onSubmit={handleAuth}
//                         sx={{
//                             display: 'flex',
//                             flexDirection: 'column',
//                             gap: 2
//                         }}
//                     >

//                         {formState === 1 && (

//                             <TextField
//                                 fullWidth
//                                 required
//                                 label="Full Name"
//                                 value={name}
//                                 onChange={(e) =>
//                                     setName(e.target.value)
//                                 }
//                                 autoFocus
//                                 sx={inputStyles}
//                             />

//                         )}

//                         <TextField
//                             fullWidth
//                             required
//                             label="Username"
//                             value={username}
//                             onChange={(e) =>
//                                 setUsername(e.target.value)
//                             }
//                             autoFocus={formState === 0}
//                             sx={inputStyles}
//                         />

//                         <TextField
//                             fullWidth
//                             required
//                             name="password"
//                             label="Password"
//                             type="password"
//                             value={password}
//                             onChange={(e) =>
//                                 setPassword(e.target.value)
//                             }
//                             sx={inputStyles}
//                         />


//                         {/* Error Message */}

//                         {error && (

//                             <Box
//                                 sx={{
//                                     p: 1.5,
//                                     borderRadius: '10px',
//                                     background: 'rgba(239,68,68,0.09)',
//                                     border: '1px solid rgba(239,68,68,0.2)'
//                                 }}
//                             >

//                                 <Typography
//                                     sx={{
//                                         color: '#f87171',
//                                         fontSize: '0.85rem'
//                                     }}
//                                 >
//                                     {error}
//                                 </Typography>

//                             </Box>

//                         )}


//                         {/* Submit Button */}

//                         <Button
//                             type="submit"
//                             fullWidth
//                             variant="contained"
//                             sx={{
//                                 mt: 1,
//                                 py: 1.6,
//                                 borderRadius: '12px',
//                                 background: '#ff9839',
//                                 color: '#111827',
//                                 fontWeight: 800,
//                                 fontSize: '0.95rem',
//                                 textTransform: 'none',
//                                 boxShadow: '0 8px 25px rgba(255,152,57,0.16)',
//                                 transition: 'all 0.25s ease',

//                                 '&:hover': {
//                                     background: '#ffad5e',
//                                     transform: 'translateY(-2px)',
//                                     boxShadow: '0 12px 30px rgba(255,152,57,0.25)'
//                                 }
//                             }}
//                         >

//                             {formState === 0
//                                 ? 'Sign In'
//                                 : 'Create Account'}

//                         </Button>

//                     </Box>


//                     {/* Footer */}

//                     <Box
//                         sx={{
//                             mt: 3.5,
//                             pt: 2.5,
//                             borderTop: '1px solid rgba(255,255,255,0.07)',
//                             display: 'flex',
//                             alignItems: 'center',
//                             justifyContent: 'center',
//                             gap: 1
//                         }}
//                     >

//                         <LockOutlinedIcon
//                             sx={{
//                                 fontSize: 14,
//                                 color: '#ff9839'
//                             }}
//                         />

//                         <Typography
//                             sx={{
//                                 fontSize: '0.75rem',
//                                 color: '#788397'
//                             }}
//                         >
//                             Secure video meetings. Anytime, anywhere.
//                         </Typography>

//                     </Box>

//                 </Paper>

//             </Box>


//             {/* Registration Success Notification */}

//             <Snackbar
//                 open={open}
//                 autoHideDuration={4000}
//                 onClose={() => setOpen(false)}
//                 anchorOrigin={{
//                     vertical: 'bottom',
//                     horizontal: 'center'
//                 }}
//             >

//                 <Alert
//                     onClose={() => setOpen(false)}
//                     severity="success"
//                     variant="filled"
//                 >
//                     {message}
//                 </Alert>

//             </Snackbar>

//         </ThemeProvider>

//     );

// }

import * as React from 'react';

import {
    Avatar,
    Box,
    Button,
    CssBaseline,
    Paper,
    TextField,
    Typography,
    Snackbar,
    Alert
} from '@mui/material';

import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VideoCallRoundedIcon from '@mui/icons-material/VideoCallRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';

import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useLocation, useNavigate } from 'react-router-dom';

import { AuthContext } from '../contexts/AuthContext';


const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#ff9839'
        },
        background: {
            default: '#090d18',
            paper: '#111827'
        }
    },
    typography: {
        fontFamily: "'Inter', 'Roboto', sans-serif"
    },
    shape: {
        borderRadius: 14
    }
});


export default function Authentication() {

    const location = useLocation();
    const navigate = useNavigate();

    const { handleRegister, handleLogin } =
        React.useContext(AuthContext);

    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [name, setName] = React.useState('');

    const [meetingCode, setMeetingCode] = React.useState('');

    const [error, setError] = React.useState('');
    const [message, setMessage] = React.useState('');

    // Modes: login, signup, guest
    const [mode, setMode] = React.useState(
        location.state?.mode || 'login'
    );

    const [open, setOpen] = React.useState(false);


    // HANDLE LOGIN, REGISTER AND GUEST
    const handleAuth = async (e) => {

        e.preventDefault();
        setError('');

        try {

            // GUEST MODE
            if (mode === 'guest') {

                const code = meetingCode.trim();

                if (!code) {
                    setError('Please enter a meeting code.');
                    return;
                }

                // Navigate to the meeting.
                // VideoMeet.jsx will ask for the guest username.
                navigate(`/${encodeURIComponent(code)}`);

                return;
            }


            // LOGIN MODE
            if (mode === 'login') {

                await handleLogin(username, password);

                return;
            }


            // REGISTER MODE
            if (mode === 'signup') {

                const result = await handleRegister(
                    name,
                    username,
                    password
                );

                setUsername('');
                setPassword('');
                setName('');

                setMessage(
                    result || 'Registration successful! Please login.'
                );

                setOpen(true);
                setMode('login');

            }

        } catch (err) {

            console.log(err);

            setError(
                err.response?.data?.message ||
                'Something went wrong!'
            );

        }

    };


    const inputStyles = {

        '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            backgroundColor: 'rgba(255,255,255,0.035)',
            transition: 'all 0.25s ease',

            '& fieldset': {
                borderColor: 'rgba(255,255,255,0.10)'
            },

            '&:hover fieldset': {
                borderColor: 'rgba(255,152,57,0.6)'
            },

            '&.Mui-focused fieldset': {
                borderColor: '#ff9839',
                borderWidth: '1.5px'
            }
        },

        '& .MuiInputLabel-root': {
            color: '#929caf'
        },

        '& .MuiInputLabel-root.Mui-focused': {
            color: '#ff9839'
        },

        '& input': {
            color: '#ffffff',
            padding: '15px'
        }

    };


    return (

        <ThemeProvider theme={theme}>

            <CssBaseline />

            <Box
                sx={{
                    minHeight: '100vh',
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    px: 2,
                    py: 4,
                    background: `
                        radial-gradient(
                            ellipse at 15% 15%,
                            rgba(255,152,57,0.12),
                            transparent 35%
                        ),
                        radial-gradient(
                            ellipse at 85% 85%,
                            rgba(79,70,229,0.12),
                            transparent 35%
                        ),
                        #090d18
                    `
                }}
            >

                {/* BACKGROUND DECORATION */}

                <Box
                    sx={{
                        position: 'absolute',
                        width: 350,
                        height: 350,
                        borderRadius: '50%',
                        background: 'rgba(255,152,57,0.07)',
                        filter: 'blur(100px)',
                        top: '-150px',
                        right: '-100px',
                        pointerEvents: 'none'
                    }}
                />

                <Box
                    sx={{
                        position: 'absolute',
                        width: 350,
                        height: 350,
                        borderRadius: '50%',
                        background: 'rgba(99,102,241,0.08)',
                        filter: 'blur(100px)',
                        bottom: '-150px',
                        left: '-100px',
                        pointerEvents: 'none'
                    }}
                />


                {/* MAIN CARD */}

                <Paper
                    elevation={0}
                    sx={{
                        width: '100%',
                        maxWidth: '440px',
                        position: 'relative',
                        zIndex: 1,
                        p: {
                            xs: 3,
                            sm: 4.5
                        },
                        borderRadius: '24px',
                        background: 'rgba(17,24,39,0.88)',
                        backdropFilter: 'blur(24px)',
                        border: '1px solid rgba(255,255,255,0.09)',
                        boxShadow: `
                            0 25px 80px rgba(0,0,0,0.45),
                            0 0 50px rgba(255,152,57,0.035)
                        `
                    }}
                >

                    {/* LOGO */}

                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            mb: 3.5
                        }}
                    >

                        <Avatar
                            sx={{
                                width: 68,
                                height: 68,
                                mb: 2,
                                bgcolor: 'rgba(255,152,57,0.13)',
                                color: '#ff9839',
                                border: '1px solid rgba(255,152,57,0.25)',
                                boxShadow: '0 0 35px rgba(255,152,57,0.12)'
                            }}
                        >

                            {mode === 'guest' ? (

                                <GroupsRoundedIcon
                                    sx={{ fontSize: 37 }}
                                />

                            ) : (

                                <VideoCallRoundedIcon
                                    sx={{ fontSize: 37 }}
                                />

                            )}

                        </Avatar>


                        <Typography
                            component="h1"
                            sx={{
                                fontSize: '1.9rem',
                                fontWeight: 800,
                                letterSpacing: '-1px',
                                color: '#ffffff'
                            }}
                        >

                            {mode === 'guest'
                                ? 'Join Meeting'
                                : 'Video Call'}

                            <Box
                                component="span"
                                sx={{ color: '#ff9839' }}
                            >
                                .
                            </Box>

                        </Typography>


                        <Typography
                            sx={{
                                mt: 1,
                                color: '#929caf',
                                fontSize: '0.85rem',
                                textAlign: 'center'
                            }}
                        >

                            {mode === 'login'
                                ? 'Welcome back! Sign in to continue.'
                                : mode === 'signup'
                                    ? 'Create your account and start connecting.'
                                    : 'Enter your meeting code to join as a guest.'}

                        </Typography>

                    </Box>


                    {/* LOGIN AND REGISTER TABS */}

                    {mode !== 'guest' && (

                        <Box
                            sx={{
                                display: 'flex',
                                p: 0.7,
                                gap: 1,
                                borderRadius: '13px',
                                background: 'rgba(255,255,255,0.045)',
                                mb: 3
                            }}
                        >

                            {['Sign In', 'Sign Up'].map((tab, index) => (

                                <Button
                                    key={tab}
                                    fullWidth
                                    onClick={() => {
                                        setMode(index === 0 ? 'login' : 'signup');
                                        setError('');
                                    }}
                                    sx={{
                                        py: 1.2,
                                        borderRadius: '10px',
                                        textTransform: 'none',
                                        fontWeight: 700,
                                        fontSize: '0.9rem',

                                        color: mode === (index === 0 ? 'login' : 'signup')
                                            ? '#111827'
                                            : '#9ca3af',

                                        background: mode === (index === 0 ? 'login' : 'signup')
                                            ? '#ff9839'
                                            : 'transparent',

                                        '&:hover': {
                                            background: mode === (index === 0 ? 'login' : 'signup')
                                                ? '#ffad5e'
                                                : 'rgba(255,255,255,0.07)'
                                        }
                                    }}
                                >

                                    {tab}

                                </Button>

                            ))}

                        </Box>

                    )}


                    {/* FORM */}

                    <Box
                        component="form"
                        onSubmit={handleAuth}
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 2
                        }}
                    >

                        {/* GUEST FORM */}

                        {mode === 'guest' && (

                            <TextField
                                fullWidth
                                required
                                label="Meeting Code"
                                placeholder="Enter meeting code"
                                value={meetingCode}
                                onChange={(e) =>
                                    setMeetingCode(e.target.value)
                                }
                                autoFocus
                                sx={inputStyles}
                            />

                        )}


                        {/* REGISTER FORM */}

                        {mode === 'signup' && (

                            <TextField
                                fullWidth
                                required
                                label="Full Name"
                                value={name}
                                onChange={(e) =>
                                    setName(e.target.value)
                                }
                                autoFocus
                                sx={inputStyles}
                            />

                        )}


                        {/* LOGIN AND REGISTER USERNAME */}

                        {mode !== 'guest' && (

                            <TextField
                                fullWidth
                                required
                                label="Username"
                                value={username}
                                onChange={(e) =>
                                    setUsername(e.target.value)
                                }
                                autoFocus={mode === 'login'}
                                sx={inputStyles}
                            />

                        )}


                        {/* LOGIN AND REGISTER PASSWORD */}

                        {mode !== 'guest' && (

                            <TextField
                                fullWidth
                                required
                                name="password"
                                label="Password"
                                type="password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                sx={inputStyles}
                            />

                        )}


                        {/* ERROR MESSAGE */}

                        {error && (

                            <Box
                                sx={{
                                    p: 1.5,
                                    borderRadius: '10px',
                                    background: 'rgba(239,68,68,0.09)',
                                    border: '1px solid rgba(239,68,68,0.2)'
                                }}
                            >

                                <Typography
                                    sx={{
                                        color: '#f87171',
                                        fontSize: '0.85rem'
                                    }}
                                >
                                    {error}
                                </Typography>

                            </Box>

                        )}


                        {/* SUBMIT BUTTON */}

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            sx={{
                                mt: 1,
                                py: 1.6,
                                borderRadius: '12px',
                                background: '#ff9839',
                                color: '#111827',
                                fontWeight: 800,
                                fontSize: '0.95rem',
                                textTransform: 'none',
                                boxShadow: '0 8px 25px rgba(255,152,57,0.16)',
                                transition: 'all 0.25s ease',

                                '&:hover': {
                                    background: '#ffad5e',
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0 12px 30px rgba(255,152,57,0.25)'
                                }
                            }}
                        >

                            {mode === 'login'
                                ? 'Sign In'
                                : mode === 'signup'
                                    ? 'Create Account'
                                    : 'Continue to Meeting →'}

                        </Button>

                    </Box>


                    {/* GUEST FOOTER */}

                    {mode === 'guest' && (

                        <Button
                            fullWidth
                            onClick={() => {
                                setMode('login');
                                setError('');
                            }}
                            sx={{
                                mt: 2,
                                color: '#ff9839',
                                textTransform: 'none',
                                fontWeight: 600
                            }}
                        >

                            Back to Sign In

                        </Button>

                    )}


                    {/* FOOTER */}

                    <Box
                        sx={{
                            mt: 3.5,
                            pt: 2.5,
                            borderTop: '1px solid rgba(255,255,255,0.07)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 1
                        }}
                    >

                        <LockOutlinedIcon
                            sx={{
                                fontSize: 14,
                                color: '#ff9839'
                            }}
                        />

                        <Typography
                            sx={{
                                fontSize: '0.75rem',
                                color: '#788397'
                            }}
                        >

                            {mode === 'guest'
                                ? 'No account required to join a meeting.'
                                : 'Secure video meetings. Anytime, anywhere.'}

                        </Typography>

                    </Box>

                </Paper>

            </Box>


            {/* REGISTRATION SUCCESS */}

            <Snackbar
                open={open}
                autoHideDuration={4000}
                onClose={() => setOpen(false)}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'center'
                }}
            >

                <Alert
                    onClose={() => setOpen(false)}
                    severity="success"
                    variant="filled"
                >
                    {message}
                </Alert>

            </Snackbar>

        </ThemeProvider>

    );

}