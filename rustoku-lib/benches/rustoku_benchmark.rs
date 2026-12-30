use criterion::{Criterion, criterion_group, criterion_main};
use rustoku_lib::Rustoku;
use rustoku_lib::core::Board;
use rustoku_lib::generate_board;
use std::hint::black_box;

const UNIQUE_PUZZLE: &str =
    "530070000600195000098000060800060003400803001700020006060000280000419005000080079";
const TWO_PUZZLE: &str =
    "295743861431865900876192543387459216612387495549216738763504189928671354154938600";

const HARD_PUZZLE: &str =
    "100007090030020008009600500005300900010080002600004000300000010040000007007000300";

fn benchmark_solve_any(c: &mut Criterion) {
    let mut group = c.benchmark_group("Solve Sudoku Puzzles");

    group.bench_function("solve_any_unique", |b| {
        let board = Board::try_from(UNIQUE_PUZZLE).unwrap();
        let rustoku = Rustoku::new(board).unwrap();
        b.iter(|| {
            black_box(rustoku.clone().solve_any());
        });
    });

    group.bench_function("solve_any_two_solutions", |b| {
        let board = Board::try_from(TWO_PUZZLE).unwrap();
        let rustoku = Rustoku::new(board).unwrap();
        b.iter(|| {
            black_box(rustoku.clone().solve_any());
        });
    });

    // AI Escargot (hard backtracking puzzle)
    group.bench_function("solve_any_hard", |b| {
        let board = Board::try_from(HARD_PUZZLE).unwrap();
        let rustoku = Rustoku::new(board).unwrap();
        b.iter(|| {
            black_box(rustoku.clone().solve_any());
        });
    });

    group.finish();
}

fn benchmark_solve_all(c: &mut Criterion) {
    let mut group = c.benchmark_group("Solve All Sudoku Puzzles");

    group.bench_function("solve_all_unique", |b| {
        let board = Board::try_from(UNIQUE_PUZZLE).unwrap();
        let rustoku = Rustoku::new(board).unwrap();
        b.iter(|| {
            black_box(rustoku.clone().solve_all());
        });
    });

    group.bench_function("solve_all_two_solutions", |b| {
        let board = Board::try_from(TWO_PUZZLE).unwrap();
        let rustoku = Rustoku::new(board).unwrap();
        b.iter(|| {
            black_box(rustoku.clone().solve_all());
        });
    });

    group.finish();
}

fn benchmark_technique_modes(c: &mut Criterion) {
    use rustoku_lib::core::TechniqueFlags;

    let mut group = c.benchmark_group("Technique Modes");

    group.bench_function("solve_unique_easy_techniques", |b| {
        let board = Board::try_from(UNIQUE_PUZZLE).unwrap();
        let rustoku = Rustoku::new(board)
            .unwrap()
            .with_techniques(TechniqueFlags::EASY);
        b.iter(|| {
            black_box(rustoku.clone().solve_any());
        });
    });

    group.bench_function("solve_unique_all_techniques", |b| {
        let board = Board::try_from(UNIQUE_PUZZLE).unwrap();
        let rustoku = Rustoku::new(board)
            .unwrap()
            .with_techniques(TechniqueFlags::all());
        b.iter(|| {
            black_box(rustoku.clone().solve_any());
        });
    });

    group.finish();
}

fn benchmark_generate_board(c: &mut Criterion) {
    let mut group = c.benchmark_group("Generate Sudoku Puzzles");

    group.bench_function("generate_board_40_clues", |b| {
        b.iter(|| {
            black_box(generate_board(40).unwrap());
        });
    });

    group.bench_function("generate_board_30_clues", |b| {
        b.iter(|| {
            black_box(generate_board(30).unwrap());
        });
    });

    group.finish();
}

fn benchmark_count_solutions(c: &mut Criterion) {
    let mut group = c.benchmark_group("Count Sudoku Solutions");

    group.bench_function("count_solutions_until_2_unique", |b| {
        let board = Board::try_from(UNIQUE_PUZZLE).unwrap();
        let rustoku = Rustoku::new(board).unwrap();
        b.iter(|| {
            black_box(rustoku.clone().count_solutions_until(2));
        });
    });

    group.bench_function("count_solutions_until_2_two_solutions", |b| {
        let board = Board::try_from(TWO_PUZZLE).unwrap();
        let rustoku = Rustoku::new(board).unwrap();
        b.iter(|| {
            black_box(rustoku.clone().count_solutions_until(2));
        });
    });

    group.finish();
}

criterion_group!(
    benches,
    benchmark_solve_any,
    benchmark_solve_all,
    benchmark_count_solutions,
    benchmark_technique_modes,
    benchmark_generate_board
);
criterion_main!(benches);
