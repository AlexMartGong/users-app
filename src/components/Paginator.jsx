import {useSelector} from "react-redux";
import {Link} from "react-router-dom";

export const Paginator = ({url}) => {
    const {pagination} = useSelector(state => state.users);
    const {page, size, totalElements, totalPages, first, last} = pagination;

    // Don't render pagination if there's no data or only one page
    if (!pagination || totalPages <= 1) {
        return null;
    }

    return (
        <nav aria-label="Page navigation">
            <ul className="pagination justify-content-center">
                {/* Previous button */}
                <li className={`page-item ${first ? 'disabled' : ''}`}>
                    <Link
                        className="page-link"
                        to={first ? '#' : `${url}/${page - 1}`}
                        tabIndex={first ? -1 : 0}
                        aria-disabled={first}
                    >
                        Previous
                    </Link>
                </li>

                {/* First page */}
                <li className={`page-item ${first ? 'disabled' : ''}`}>
                    <Link
                        className="page-link"
                        to={first ? '#' : `${url}/0`}
                        tabIndex={first ? -1 : 0}
                        aria-disabled={first}
                    >
                        First
                    </Link>
                </li>

                {/* Current page info */}
                <li className="page-item active">
                    <span className="page-link">
                        {page + 1} of {totalPages}
                    </span>
                </li>

                {/* Last page */}
                <li className={`page-item ${last ? 'disabled' : ''}`}>
                    <Link
                        className="page-link"
                        to={last ? '#' : `${url}/${totalPages - 1}`}
                        tabIndex={last ? -1 : 0}
                        aria-disabled={last}
                    >
                        Last
                    </Link>
                </li>

                {/* Next button */}
                <li className={`page-item ${last ? 'disabled' : ''}`}>
                    <Link
                        className="page-link"
                        to={last ? '#' : `${url}/${page + 1}`}
                        tabIndex={last ? -1 : 0}
                        aria-disabled={last}
                    >
                        Next
                    </Link>
                </li>
            </ul>

            {/* Page info */}
            <div className="d-flex justify-content-center mt-2">
                <small className="text-muted">
                    Showing {page * size + 1} to {Math.min((page + 1) * size, totalElements)} of {totalElements} entries
                </small>
            </div>
        </nav>
    )
}
