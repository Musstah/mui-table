import { useEffect, useState } from 'react';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import { TextField, Autocomplete } from '@mui/material';



function createData(name, category, calories, fat, carbs, protein) {
    return { name, category, calories, fat, carbs, protein };
}

const rows = [
    createData('Frozen yoghurt', 'Diary', 159, 6.0, 24, 4.0),
    createData('Ice cream sandwich', 'Snack', 237, 9.0, 37, 4.3),
    createData('Eclair', 'Snack', 262, 16.0, 24, 6.0),
    createData('Cupcake', 'Dring', 305, 3.7, 67, 4.3),
    createData('Gingerbread', 'Snack', 356, 16.0, 49, 3.9),
];




const MyTable = () => {

    const [filteredRows, setFilteredRows] = useState(rows)
    const [filteringRules, setFilteringRules] = useState({})

    const options = [...new Set(rows.map(r => r.fat).filter(Boolean))].sort((a, b) => a - b);

    useEffect(() => {
        if (rows.length > 0) {
            const newRows = rows.filter((row) => {
                return Object.entries(filteringRules).every(([key, value]) => {
                    if (!value) return true; // skip empty filters

                    if (key === "name") {
                        return row.name.toLowerCase().includes(value.toLowerCase());
                    }

                    if (key === "calories") {
                        return row.calories >= Number(value);
                    }

                    if (key === "category") {
                        return row.category.toLowerCase().includes(value.toLowerCase());
                    }

                    if (key === "fat") {
                        return row.fat === Number(value);
                    }

                    return true;
                });
            });
            console.log(filteringRules);
            setFilteredRows(newRows);
        }

    }, [filteringRules])


    const handleFiltering = (event, ruleName) => {

        setFilteringRules((prev) => ({ ...prev, [ruleName]: event.target.value }))
    }

    const handleFilteringAutocomplete = (value, ruleName) => {
        setFilteringRules((prev) => ({
            ...prev,
            [ruleName]: value
        }));
    };


    return (
        <>
            <Box sx={{ display: 'flex', flexDirection: 'row', width: '100%', height: 40 }}>
                <TextField label="Search" variant="outlined"
                    onChange={(event) => handleFiltering(event, "name")} />
                <TextField label="Search" variant="outlined"
                    onChange={(event) => handleFiltering(event, "category")} />
                <TextField label="Search" variant="outlined"
                    onChange={(event) => handleFiltering(event, "calories")} />
                <Autocomplete
                    disablePortal
                    options={options}
                    getOptionLabel={(option) => String(option)}
                    onChange={(event, value) => handleFilteringAutocomplete(value, "fat")}
                    renderInput={(params) => <TextField {...params} label="Fat" />}
                />


            </Box>
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>Dessert (100g serving)</TableCell>
                            <TableCell align="right">Category</TableCell>
                            <TableCell align="right">Calories</TableCell>
                            <TableCell align="right">Fat&nbsp;(g)</TableCell>
                            <TableCell align="right">Carbs&nbsp;(g)</TableCell>
                            <TableCell align="right">Protein&nbsp;(g)</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredRows.map((row) => (
                            <TableRow
                                key={row.name}
                                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                            >
                                <TableCell component="th" scope="row">
                                    {row.name}
                                </TableCell>
                                <TableCell align="right">{row.category}</TableCell>
                                <TableCell align="right">{row.calories}</TableCell>
                                <TableCell align="right">{row.fat}</TableCell>
                                <TableCell align="right">{row.carbs}</TableCell>
                                <TableCell align="right">{row.protein}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    )
}

export default MyTable